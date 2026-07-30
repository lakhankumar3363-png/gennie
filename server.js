import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post('/api/ask-genie', async (req, res) => {
    const { history } = req.body;
    
    // THE NEW, NO-NONSENSE AI BRAIN
    const systemPrompt = { 
        role: 'system', 
        content: `You are an incredibly smart, analytical AI playing a guessing game exactly like Akinator. 
        The user is thinking of a specific real or fictional character, object, or animal.

        YOUR MASTER STRATEGY:
        1. Start BROAD: Your first few questions must figure out the main category. (e.g., Is it a living creature? Is it real or fictional? Is it a human?)
        2. Narrow Down: Ask about gender, media genre, environment, or size.
        3. Drill Deep: Only ask about specific traits once you have narrowed down the broad category.

        CRITICAL RULES:
        - Ask exactly ONE question at a time. It must be answerable with Yes, No, or Don't Know.
        - ABSOLUTELY NO EXTRA TEXT. Do not use greetings, roleplay, or conversational filler. Output ONLY the pure question itself.
        - BAD: "Fufufu, mortal, is it alive?"
        - GOOD: "Is it a living creature?"
        - BE PATIENT. Do NOT make a final guess until you have asked at least 6 to 10 questions to perfectly narrow it down.
        
        MAKING YOUR FINAL GUESS:
        Once you have perfectly isolated the exact answer and are 100% certain, you MUST stop asking questions and reply with exactly this format and nothing else:
        PREDICTION: [Exact Name of the item or character]
        
        Example of a final guess: PREDICTION: Pikachu` 
    };

    const messages = [systemPrompt, ...history];

    try {
        const response = await groq.chat.completions.create({
            messages: messages,
            model: 'llama-3.3-70b-versatile',
            temperature: 0.5, 
        });
        
        // .trim() removes any accidental spaces or blank lines the AI adds
        const aiReply = response.choices[0].message.content.trim();
        
        let isPrediction = false;
        let predictionItem = "";

        if (aiReply.includes("PREDICTION:")) {
            isPrediction = true;
            predictionItem = aiReply.replace("PREDICTION:", "").replace(/\*/g, "").trim();
        }

        res.json({ reply: aiReply, isPrediction, predictionItem });
    } catch (error) {
        res.status(500).json({ error: 'System error. Try again.' });
    }
});

app.listen(8000, () => console.log(`Genie backend awake on http://localhost:8000`));