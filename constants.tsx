
import React from 'react';
import { Service, PricingPlan, Testimonial } from './types';
import { Dumbbell, Users, Target, Clock, ShieldCheck, HeartPulse, Flame, Footprints } from 'lucide-react';

export const BUSINESS_INFO = {
  name: 'IronCore Gym',
  address: '123 Fitness Blvd, Downtown District, City 90210',
  phone: '(555) 123-4567',
  email: 'hello@ironcoregym.com',
  founded: 2015,
  status: 'Accepting New Members for 2026',
  award: 'Rated #1 Best Local Gym 2026',
  hours: [
    { day: 'Monday - Friday', time: '5:00 AM - 11:00 PM' },
    { day: 'Saturday - Sunday', time: '7:00 AM - 9:00 PM' },
  ]
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Personal Training',
    description: 'Expert one-on-one sessions tailored to your body and goals. $240 monthly package available.',
    icon: 'Dumbbell'
  },
  {
    id: '2',
    title: 'Group Fitness',
    description: 'High-intensity classes focused on community and collective progress.',
    icon: 'Users'
  },
  {
    id: '3',
    title: 'Strength & Conditioning',
    description: 'The foundation of performance. Build functional power with elite equipment.',
    icon: 'Target'
  },
  {
    id: '4',
    title: 'Fat Loss Programs',
    description: 'Scientifically backed nutrition and metabolic conditioning to transform your physique.',
    icon: 'Flame'
  }
];

export const PRICING: PricingPlan[] = [
  {
    id: 'day-pass',
    name: 'Day Pass',
    price: '$15',
    period: 'day',
    features: ['Single Entry Access', 'Full Gym Floor', 'Locker Room & Showers', 'Valid for 24 Hours']
  },
  {
    id: 'monthly',
    name: 'Monthly Membership',
    price: '$49',
    period: 'month',
    isPopular: true,
    features: ['Unlimited Gym Access', 'All Group Classes', 'Free Assessment', 'No Long-term Contract', 'Award-Winning Facility']
  },
  {
    id: 'pt-package',
    name: 'Personal Training',
    price: '$240',
    period: 'month',
    features: ['8 Private Sessions', 'Custom Nutrition Plan', 'Progress Tracking', 'Unlimited Gym Access Included', 'Priority Booking']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Member since 2020',
    content: "The culture here is unmatched. It's a serious gym for people who actually want to work.",
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'New Member',
    content: "Finally a gym that focuses on performance over aesthetics. The trainers here are the real deal.",
    rating: 5
  },
  {
    id: '3',
    name: 'David Rodriguez',
    role: 'Athlete',
    content: "IronCore has the best lifting platforms in the city. Clean, professional, and results-driven.",
    rating: 5
  }
];
