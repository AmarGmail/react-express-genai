import cors from "cors";
import express from "express";
import dotenv from "dotenv/config";    
import {GoogleGenAI} from "@google/genai";

const app = express();
app.use(cors());
const port =3000;

//parse json request bodies
app.use(express.json());

//read api from environment variable
const ai_key = process.env.GEMINI_API_KEY;

if (!ai_key) {
    console.error("GEMINI_API_KEY not found or set");
    process.exit(1);
}

const ai_client = new GoogleGenAI({
    ai_key: ai_key
});

//health check endpoint
app.get("/", (req, res) => {
    res.send("Gemini backend is running");
});

//AI endpoint
app.post("/generate", async (req, res) => {
    try {
        const {prompt} = req.body;

        if (!prompt) {
            return res.status(400).json({
                error: "Prompt is required."
            });
        }
        console.log("Received prompt:", prompt);

        const response = await ai_client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt
        });
        console.log("Successfully generated response.");

        res.json({
            answer: response.text
        });

    } catch (error) {
        console.error("Error generating content:", error);
        res.status(500).json({
            error: error.message
        });
    }
});

app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
})
