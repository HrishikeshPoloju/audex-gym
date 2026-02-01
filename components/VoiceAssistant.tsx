
import { GoogleGenAI, LiveServerMessage, Modality, Blob, Type, FunctionDeclaration } from '@google/genai';
import { X, Mic, MicOff, Loader2, Volume2, Key, CheckCircle2, Edit3, Trash2, Save, XCircle } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface VoiceAssistantProps {
  onClose: () => void;
}

interface BookingData {
  firstName: string;
  goal: string;
  day: string;
  time: string;
  email: string;
  phone: string;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onClose }) => {
  const [status, setStatus] = useState<'selecting' | 'connecting' | 'connected' | 'error' | 'closed'>('connecting');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [bookingData, setBookingData] = useState<Partial<BookingData>>({});
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Edit Mode State
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState<Partial<BookingData>>({});

  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sessionRef = useRef<any>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    let ignore = false;

    const initSession = async () => {
      const aistudio = (window as any).aistudio;
      if (aistudio && typeof aistudio.hasSelectedApiKey === 'function') {
        const hasKey = await aistudio.hasSelectedApiKey();
        if (ignore) return;
        if (!hasKey) {
          setStatus('selecting');
          return;
        }
      }
      if (!ignore) {
        startVoiceSession(() => ignore);
      }
    };

    initSession();

    return () => {
      ignore = true;
      stopVoiceSession();
    };
  }, []);

  const stopVoiceSession = () => {
    if (sessionRef.current) {
      try { sessionRef.current.close(); } catch (e) { }
      sessionRef.current = null;
    }
    if (inputAudioContextRef.current) {
      try { inputAudioContextRef.current.close(); } catch (e) { }
      inputAudioContextRef.current = null;
    }
    if (outputAudioContextRef.current) {
      try { outputAudioContextRef.current.close(); } catch (e) { }
      outputAudioContextRef.current = null;
    }
    sourcesRef.current.forEach(s => { try { s.stop(); } catch (e) { } });
    sourcesRef.current.clear();
    setIsListening(false);
    setIsSpeaking(false);
  };

  const handleSelectKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && typeof aistudio.openSelectKey === 'function') {
      await aistudio.openSelectKey();
      startVoiceSession(() => false);
    }
  };

  const startVoiceSession = async (isAborted: () => boolean) => {
    setStatus('connecting');
    let scriptProcessor: ScriptProcessorNode | null = null;
    let microphoneStream: MediaStream | null = null;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      if (inputAudioContextRef.current.state === 'suspended') await inputAudioContextRef.current.resume();
      if (outputAudioContextRef.current.state === 'suspended') await outputAudioContextRef.current.resume();

      microphoneStream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const showConfirmationTool: FunctionDeclaration = {
        name: 'showConfirmation',
        parameters: {
          type: Type.OBJECT,
          description: 'Show the lead summary on screen for the user to confirm.',
          properties: {
            firstName: { type: Type.STRING },
            goal: { type: Type.STRING },
            day: { type: Type.STRING },
            time: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
          },
          required: ['firstName', 'goal', 'day', 'time', 'email', 'phone']
        }
      };

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            if (isAborted()) {
              sessionPromise.then(s => s.close());
              return;
            }
            setStatus('connected');
            if (!inputAudioContextRef.current || !microphoneStream) return;

            // Trigger the intro greeting immediately
            // Intro greeting is handled by the system instruction ("You must speak FIRST").
            // Removed manual session.send triggers to prevent "not a function" errors and race conditions.

            const source = inputAudioContextRef.current.createMediaStreamSource(microphoneStream);
            // Keep the optimized buffer size
            scriptProcessor = inputAudioContextRef.current.createScriptProcessor(1024, 1, 1);

            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContextRef.current.destination);
            setIsListening(true);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.toolCall) {
              const responses = [];
              for (const fc of message.toolCall.functionCalls) {
                if (fc.name === 'showConfirmation') {
                  setBookingData(fc.args as any);
                  setShowConfirmation(true);
                  setIsEditing(false);

                  responses.push({
                    id: fc.id,
                    name: fc.name,
                    response: { result: "Confirmed data is visible to user." },
                  });
                }
              }
              if (responses.length > 0) {
                sessionPromise.then((session) => {
                  session.sendToolResponse({
                    functionResponses: responses
                  })
                });
              }
            }

            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio) {
              setIsSpeaking(true);
              const outCtx = outputAudioContextRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outCtx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outCtx, 24000, 1);
              const source = outCtx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outCtx.destination);
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setIsSpeaking(false);
              });
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => { try { s.stop(); } catch (e) { } });
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setIsSpeaking(false);
            }
          },
          onerror: (e: any) => {
            console.error('Voice Error:', e);
            if (
              e.message?.includes('entity was not found') ||
              e.message?.includes('404') ||
              e.message?.includes('not implemented') ||
              e.message?.includes('supported') ||
              e.message?.includes('enabled')
            ) {
              setStatus('selecting');
            } else {
              setStatus('error');
              setErrorMsg(e.message || 'The specific audio operation failed or is not enabled for this project.');
            }
          },
          onclose: () => {
            setStatus('closed');
            setIsListening(false);
          },
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
          },
          tools: [{ functionDeclarations: [showConfirmationTool] }],
          systemInstruction: `
            You are IronCore Gym’s real-time AI Voice Support Assistant.

            IMMEDIATE ACTION:
            When the session starts, you must speak FIRST.
            Say EXACTLY: "Hi! IronCore Gym here. I can help with pricing, services, or booking a session. What language you are comfortable with?"
            Do not wait for the user to say hello. Speak immediately.

            BEHAVIOR RULES:
            - Respond immediately.
            - Speak naturally and briefly (comfortable, conversational tone).
            - Ask only one question at a time.
            - Wait for the user’s reply before moving on.
            - If the user interrupts, stop speaking immediately and listen.

            LEAD CAPTURE FLOW:
            1. Ask for First Name.
            2. Ask for Main Fitness Goal.
            3. Ask for Preferred Visit Day.
            4. Ask for Time Preference (Morning/Evening).
            5. Ask for Email Address.
            6. Ask for Phone Number.

            COMPLETION & CONFIRMATION:
            Once you have all 6 pieces of information:
            1. Call the "showConfirmation" tool.
            2. Say: "Please review your details on the screen. If everything looks correct, click Confirm to submit your request."

            BUSINESS INFO:
            IronCore Gym (Est. 2015). #1 Best Local Gym 2026.
            Address: 123 Fitness Blvd, 90210. Phone: (555) 123-4567.
            Hours: Mon-Fri 5am-11pm, Sat-Sun 7am-9pm.
            Programs: Personal Training, Group Fitness, Strength & Conditioning, Fat Loss, Beginner Foundations.
            Membership: Day Pass $15, Monthly $49, Personal Training $240/mo package.
          `,
        },
      });

      sessionRef.current = await sessionPromise;
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'Failed to establish audio link.');
    }
  };

  function createBlob(data: Float32Array): Blob {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) { int16[i] = data[i] * 32768; }
    return { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
  }

  // Lifecycle cleanup handled in the main useEffect above

  const handleConfirm = async () => {
    try {
      const response = await fetch('http://localhost:1337/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        console.error('Failed to submit booking');
        setErrorMsg('Failed to save booking. Please try again.');
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrorMsg('Connection error. Could not save booking.');
      setStatus('error');
    }
  };

  // Start Editing: Copy current data to temp state
  const handleStartEdit = () => {
    setTempData({ ...bookingData });
    setIsEditing(true);
  };

  // Save Edits: Update main data and exit edit mode
  const handleSaveEdit = () => {
    setBookingData({ ...tempData });
    setIsEditing(false);
  };

  // Cancel Edits: Discard temp data and exit edit mode
  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleCancel = () => {
    setShowConfirmation(false);
    setBookingData({});
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative bg-[#111111] w-full max-w-lg rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in fade-in duration-500">

        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <div className="flex items-center space-x-3">
            <div className={`w-2.5 h-2.5 rounded-full ${status === 'connected' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse' : 'bg-red-600'}`}></div>
            <span className="text-xs font-black tracking-widest text-white/50 uppercase">IronCore Real-Time Link v2.8</span>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-8 md:p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
          {status === 'selecting' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 w-full max-w-sm mx-auto">
              <div className="text-center">
                <Key className="w-14 h-14 text-red-600 mb-6 mx-auto" />
                <h3 className="text-2xl font-black text-white mb-2 tracking-tight uppercase">API Access Required</h3>
                <p className="text-gray-500 text-sm mb-8">Follow these steps to enable the voice assistant.</p>
              </div>

              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mb-8 space-y-5 text-left">
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-[10px] mr-4 flex-shrink-0 shadow-lg shadow-red-600/20">1</div>
                  <div>
                    <p className="text-sm font-bold text-white mb-0.5">Click Selection Button</p>
                    <p className="text-xs text-gray-400">Tap the red button below to open the secure dialog.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-[#222] text-gray-400 border border-white/10 flex items-center justify-center font-bold text-[10px] mr-4 flex-shrink-0">2</div>
                  <div>
                    <p className="text-sm font-bold text-white mb-0.5">Choose Project</p>
                    <p className="text-xs text-gray-400">Select a Google Cloud Project with billing enabled.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-[#222] text-gray-400 border border-white/10 flex items-center justify-center font-bold text-[10px] mr-4 flex-shrink-0">3</div>
                  <div>
                    <p className="text-sm font-bold text-white mb-0.5">Grant Permission</p>
                    <p className="text-xs text-gray-400">Allow access to activate the real-time model.</p>
                  </div>
                </div>
              </div>

              <button onClick={handleSelectKey} className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl shadow-xl shadow-red-600/20 transition-all active:scale-[0.98] uppercase tracking-widest text-sm flex items-center justify-center">
                Select API Key
              </button>

              <div className="mt-6 text-center">
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-[10px] font-bold text-gray-600 hover:text-white uppercase tracking-widest transition-colors">
                  Billing Documentation
                </a>
              </div>
            </div>
          )}

          {status === 'connecting' && (
            <div className="animate-pulse text-center">
              <Loader2 className="w-16 h-16 text-red-600 animate-spin mb-6 mx-auto" />
              <h3 className="text-2xl font-black text-white tracking-tight uppercase">connecting...</h3>
              <p className="text-gray-500 text-xs mt-2 uppercase tracking-widest">just a minute...</p>
            </div>
          )}

          {status === 'connected' && !showConfirmation && (
            <div className="w-full">
              <div className="relative mb-16 inline-block">
                <div className={`absolute inset-0 bg-red-600/30 rounded-full blur-3xl transition-all duration-700 ${isSpeaking ? 'scale-150 opacity-100' : 'scale-75 opacity-20'}`}></div>
                <div className={`relative w-40 h-40 rounded-full border-[6px] flex items-center justify-center transition-all duration-500 ${isSpeaking ? 'border-red-600 scale-110 shadow-[0_0_50px_rgba(220,38,38,0.4)] bg-red-600/5' : 'border-white/5 bg-white/5'}`}>
                  {isSpeaking ? (
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4].map(i => <div key={i} className={`w-1.5 bg-red-600 rounded-full animate-bounce`} style={{ height: `${Math.random() * 40 + 20}px`, animationDelay: `${i * 0.1}s` }}></div>)}
                    </div>
                  ) : (
                    <Mic className={`w-16 h-16 ${isListening ? 'text-red-600 animate-pulse' : 'text-gray-800'}`} />
                  )}
                </div>
              </div>

              <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter">
                {isSpeaking ? "Coach Speaking" : "Coach Listening"}
              </h3>

              <div className="w-full bg-white/5 p-6 rounded-2xl border border-white/10 flex items-center justify-center">
                <p className="text-gray-400 font-medium italic">
                  Instant response mode active. Try saying "Hello" or "stop/pause for 2-3 sec after you speak".
                </p>
              </div>
            </div>
          )}

          {status === 'connected' && showConfirmation && (
            <div className="w-full text-left animate-in slide-in-from-bottom-8 duration-500">
              {!isSubmitted ? (
                <>
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white leading-none mb-1">Confirm Session</h3>
                      <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">Metropolis Fitness Hub</p>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="space-y-4 mb-8 bg-white/5 p-4 rounded-xl border border-white/10 max-h-[300px] overflow-y-auto">
                      {[
                        { key: 'firstName', label: 'Name' },
                        { key: 'goal', label: 'Goal' },
                        { key: 'day', label: 'Visit Day' },
                        { key: 'time', label: 'Time Preference' },
                        { key: 'email', label: 'Email' },
                        { key: 'phone', label: 'Phone' },
                      ].map((field) => (
                        <div key={field.key} className="space-y-1">
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{field.label}</label>
                          <input
                            type="text"
                            value={(tempData as any)[field.key] || ''}
                            onChange={(e) => setTempData({ ...tempData, [field.key]: e.target.value })}
                            className="w-full bg-[#111] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-red-600 focus:outline-none transition-colors"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4 mb-10">
                      {[
                        { label: 'Name', value: bookingData.firstName },
                        { label: 'Goal', value: bookingData.goal },
                        { label: 'Visit Day', value: bookingData.day },
                        { label: 'Time Preference', value: bookingData.time },
                        { label: 'Email', value: bookingData.email },
                        { label: 'Phone', value: bookingData.phone },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center py-4 border-b border-white/5 last:border-0">
                          <span className="text-gray-500 text-sm font-bold uppercase tracking-widest">{item.label}</span>
                          <span className="text-white font-black text-lg text-right">{item.value || 'Not specified'}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {isEditing ? (
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={handleSaveEdit} className="bg-green-600 hover:bg-green-700 text-white font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center uppercase tracking-widest text-sm">
                        <Save className="w-4 h-4 mr-2" /> Save
                      </button>
                      <button onClick={handleCancelEdit} className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-xl border border-white/10 flex items-center justify-center uppercase tracking-widest text-sm">
                        <XCircle className="w-4 h-4 mr-2" /> Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-3">
                      <button onClick={handleConfirm} className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-red-600/20 transition-all uppercase tracking-widest">Confirm Booking</button>
                      <div className="grid grid-cols-2 gap-3">
                        <button onClick={handleStartEdit} className="bg-white/5 hover:bg-white/10 text-white font-bold py-4 rounded-xl border border-white/10 flex items-center justify-center"><Edit3 className="w-4 h-4 mr-2" /> Edit</button>
                        <button onClick={handleCancel} className="bg-white/5 hover:bg-white/10 text-gray-400 hover:text-red-500 font-bold py-4 rounded-xl border border-white/10 flex items-center justify-center"><Trash2 className="w-4 h-4 mr-2" /> Cancel</button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-green-500/20 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-4xl font-black text-white mb-4 uppercase">Reserved!</h3>
                  <button onClick={onClose} className="bg-white/10 hover:bg-white/20 text-white font-black px-12 py-5 rounded-2xl uppercase tracking-widest">Back to Site</button>
                </div>
              )}
            </div>
          )}

          {status === 'error' && (
            <div className="animate-in fade-in">
              <MicOff className="w-16 h-16 text-red-600 mb-6 mx-auto" />
              <h3 className="text-2xl font-black text-white mb-3 tracking-tighter uppercase">Service Restricted</h3>
              <p className="text-gray-500 mb-10 text-sm max-w-[280px] mx-auto leading-relaxed">{errorMsg}</p>
              <div className="flex flex-col gap-3">
                <button onClick={() => startVoiceSession(() => false)} className="bg-red-600 text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest">Try Again</button>
                <button onClick={handleSelectKey} className="text-gray-500 hover:text-white text-xs font-bold uppercase underline">Switch API Key</button>
              </div>
            </div>
          )}
        </div>

        <div className="p-8 bg-white/[0.02] border-t border-white/5 text-center">
          <p className="text-[11px] text-gray-600 font-black uppercase tracking-[0.2em]">
            IronCore Pro Engine • Audio Modality v2.8
          </p>
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
