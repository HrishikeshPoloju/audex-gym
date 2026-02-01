import express from 'express';
import { google } from 'googleapis';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 1337;

// Enable CORS for frontend requests
app.use(cors());
// Parse JSON bodies
app.use(express.json());

// Initialize Auth once (Sheets only now)
const auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: [
        "https://www.googleapis.com/auth/spreadsheets",
    ],
});

async function sendEmail(to, bookingData) {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const subject = "Booking Confirmation - IronCore Gym";
        const body = `
Dear ${bookingData.firstName},

Thank you for booking with IronCore Gym!

Here are your confirmed details:
- Goal: ${bookingData.goal}
- Date: ${bookingData.day}
- Time: ${bookingData.time}
- Phone: ${bookingData.phone}

We look forward to seeing you!

Best regards,
The IronCore Team
        `;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: to,
            subject: subject,
            text: body
        };

        await transporter.sendMail(mailOptions);
        console.log(`Email sent successfully to ${to}`);
    } catch (error) {
        console.error("Failed to send email:", error.message);
        // Do not throw, so booking saves even if email fails
    }
}

app.post('/', async (req, res) => {
    try {
        const { firstName, goal, day, time, email, phone } = req.body;
        console.log("Received booking:", { firstName, goal, day, time, email, phone });

        // Create client instance for auth
        const client = await auth.getClient();

        // Instance of Google Sheets API
        const googleSheets = google.sheets({ version: "v4", auth: client });

        const spreadsheetId = "1CvdF9am2hSQC2heAatorNCb439T-gX-3wOLAtjbjplw";

        // Write row(s) to spreadsheet
        // Columns: Name, Goal, Day, Time, Email, Phone, Timestamp
        await googleSheets.spreadsheets.values.append({
            auth,
            spreadsheetId,
            range: "Sheet1!A:G",
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [[firstName, goal, day, time, email, phone, new Date().toISOString()]],
            },
        });
        console.log("Saved to Sheets successfully.");

        // Send Email
        if (email) {
            await sendEmail(email, { firstName, goal, day, time, phone });
        }

        res.status(200).send("Successfully submitted! Thank you!");
    } catch (error) {
        console.error("Error saving to sheets:", error);
        res.status(500).send("Failed to save data.");
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
