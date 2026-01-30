import express from 'express';
import { google } from 'googleapis';
import cors from 'cors';

const app = express();
const PORT = 1337;

// Enable CORS for frontend requests
app.use(cors());
// Parse JSON bodies
app.use(express.json());

app.post('/', async (req, res) => {
    try {
        const { firstName, goal, experience, day, time } = req.body;
        console.log("Received booking:", { firstName, goal, experience, day, time });

        const auth = new google.auth.GoogleAuth({
            keyFile: "credentials.json",
            scopes: "https://www.googleapis.com/auth/spreadsheets",
        });

        // Create client instance for auth
        const client = await auth.getClient();

        // Instance of Google Sheets API
        const googleSheets = google.sheets({ version: "v4", auth: client });

        const spreadsheetId = "1CvdF9am2hSQC2heAatorNCb439T-gX-3wOLAtjbjplw";

        // Write row(s) to spreadsheet
        // Columns: Name, Goal, Experience, Day, Time
        await googleSheets.spreadsheets.values.append({
            auth,
            spreadsheetId,
            range: "Sheet1!A:E",
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [[firstName, goal, experience, day, time, new Date().toISOString()]],
            },
        });

        res.status(200).send("Successfully submitted! Thank you!");
        console.log("Saved to Sheets successfully.");
    } catch (error) {
        console.error("Error saving to sheets:", error);
        res.status(500).send("Failed to save data.");
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
