import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY is not configured or is placeholder. Using mock generator fallback.");
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// 1. Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    hasGeminiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
  });
});

// 2. Generate customized blueprint parameters
app.post("/api/generate-blueprint", async (req, res) => {
  const { appType } = req.body;
  const targetApp = appType || "E-commerce platform with stripe checkout";

  const ai = getGeminiClient();
  if (!ai) {
    // Elegant fallback mock response
    return res.json({
      isFallback: true,
      appType: targetApp,
      syntheticDataRecipe: {
        title: "E-Commerce User & Order Generator",
        description: `Generates high-fidelity mock customer data, checkout baskets, and payment traces tailored for a ${targetApp}.`,
        sampleInputs: [
          { name: "John Doe", email: "johndoe@example.com", cart: [{ itemId: "prod_101", qty: 2 }] }
        ]
      },
      evaluationSuite: {
        metricName: "Checkout Conversion Rate",
        benchmarkTargets: "98.5% selector matching accuracy across checkout, login, and registration screens."
      },
      agentRecipe: `Preloaded testing agent recipe for ${targetApp}. Simulated navigation mapping 12 screen transitions including checkout verification.`
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an expert ML and Software Architect. The user is building AetherDev, a 3-month viral agentic testing framework.
Generate a tailored JSON blueprint for testing a: "${targetApp}".
The output must match this JSON structure:
{
  "isFallback": false,
  "appType": "string (the app target)",
  "syntheticDataRecipe": {
    "title": "string (name of synthetic gen file)",
    "description": "string (description of mock inputs)",
    "sampleInputs": "array of objects showing 1-2 realistic mock inputs"
  },
  "evaluationSuite": {
    "metricName": "string",
    "benchmarkTargets": "string"
  },
  "agentRecipe": "string (brief instruction telling the AetherDev agent how to explore this target app)"
}
Return ONLY valid JSON. No markdown backticks, no comments, no extra text.`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini blueprint generation failed:", error);
    res.status(500).json({ error: error.message || "Failed to generate blueprint" });
  }
});

// 3. Simulate an autonomous visual agent step
app.post("/api/simulate-step", async (req, res) => {
  const { appType, stepNumber, previousActions } = req.body;
  const targetApp = appType || "E-commerce platform";
  const stepNum = stepNumber || 1;
  const history = previousActions || [];

  const ai = getGeminiClient();
  if (!ai) {
    // Dynamic simulated steps depending on step number
    const fallbackSteps = [
      {
        step: 1,
        agentState: "Analyzing Home Screen",
        thought: `Let's identify the primary interactive elements on the home page of this ${targetApp}. I'm searching ChromaDB for similar UI states.`,
        memoryHit: "ChromaDB Query: No previous matching layout embedding. Initializing state graph Root Node: 'HomeView'.",
        visualAnalysis: "Screenshot highlights: 1 Header Nav, 1 Carousel, 3 Product Cards, 1 Footer.",
        action: "CLICK",
        selector: "div[data-testid='product-card-1']",
        confidence: 96,
        selfHealingTriggered: false
      },
      {
        step: 2,
        agentState: "Product Detail View",
        thought: "Arrived at Product Details. I need to verify that 'Add to Cart' works. The selector matches our Qwen-Coder-3B confidence limit.",
        memoryHit: "ChromaDB Query: Node transition 'HomeView' -> 'ProductDetails'. Path confidence 92%.",
        visualAnalysis: "Detected CTA: Large orange button 'Add to Basket'. Coordinates [x=480, y=360].",
        action: "CLICK",
        selector: "button#add-to-basket",
        confidence: 98,
        selfHealingTriggered: false
      },
      {
        step: 3,
        agentState: "Cart Checkout Verification",
        thought: "Shopping cart modal opened. Trying to find the Checkout checkout action. The element seems to have a dynamic ID.",
        memoryHit: "ChromaDB Query: Multiple matching button overlays. Similarity threshold met.",
        visualAnalysis: "Overlay detected. Close icon present. Blue button text 'Proceed to Pay'.",
        action: "CLICK",
        selector: "button[class*='checkout-btn']",
        confidence: 68,
        selfHealingTriggered: true,
        healingNotes: "Target button did not register click event. Synthesizing 3 alternate CSS locator patterns and running localized SFT training loop update. Restored confidence to 99%. Used backup path '.pay-now-btn'."
      }
    ];

    const idx = (stepNum - 1) % fallbackSteps.length;
    return res.json(fallbackSteps[idx]);
  }

  try {
    const historyText = JSON.stringify(history);
    const prompt = `You are simulating AetherDev, a highly advanced multimodal agentic QA framework exploring a "${targetApp}".
Simulate step ${stepNum} of the autonomous run. The user's past actions are: ${historyText}.
Generate a JSON object modeling the agent's inner loop:
{
  "step": ${stepNum},
  "agentState": "string describing the current state (e.g. 'Analyzing Checkout Screen')",
  "thought": "string (the agent's logical plan and architectural reasoning for this action)",
  "memoryHit": "string (how ChromaDB vector database is queried to find similar past states/elements)",
  "visualAnalysis": "string (the computer vision description of the current screenshot coordinates and DOM nodes)",
  "action": "string (e.g. 'CLICK', 'FILL', 'VERIFY')",
  "selector": "string (the predicted CSS selector)",
  "confidence": number (0 to 100),
  "selfHealingTriggered": boolean,
  "healingNotes": "string (if selfHealingTriggered is true, detail how a localized SFT fine-tuning dataset was generated and trained to fix the failed selector in 500ms; otherwise empty)"
}
Return ONLY valid JSON. No backticks, no markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini agent simulation failed:", error);
    res.status(500).json({ error: error.message || "Failed to simulate agent step" });
  }
});

// 4. Generate custom testing personas
app.post("/api/generate-persona", async (req, res) => {
  const { appType } = req.body;
  const targetApp = appType || "E-commerce store";

  const ai = getGeminiClient();
  if (!ai) {
    // Dynamic mock fallback personas
    return res.json([
      {
        name: "Impatient Speedrunner",
        avatar: "⚡",
        description: "An aggressive power user who clicks buttons rapidly, expects fast page loads (<500ms), and bypasses standard navigation paths.",
        cadence: "150-250ms per keypress, double clicks common",
        frustrationThreshold: "High (quits or triggers error flags after 2 seconds of lag)",
        testScenario: "Clicks 'Add' twice, rapidly toggles checkout terms, double clicks checkout submit."
      },
      {
        name: "Screen-Reader Client",
        avatar: "👁️‍🗨️",
        description: "An accessibility tester requiring clean aria labels, keyboard-only tab focus, and logical structural DOM hierarchy.",
        cadence: "Standard tab cadence (~400ms per navigation)",
        frustrationThreshold: "Low (triggers critical failure if focus gets trapped in modular dialogs)",
        testScenario: "Uses keyboard tab navigation to select product variation, presses ENTER to buy, confirms cart via screen reader announcement validation."
      },
      {
        name: "Chaotic Monkey",
        avatar: "🐒",
        description: "A random-input stress-tester who inputs special characters, extremely long text strings, and clicks random visual coordinates.",
        cadence: "Highly irregular (ranging from 10ms to 2000ms)",
        frustrationThreshold: "None (never gives up, attempts to break the backend boundaries)",
        testScenario: "Injects '<script>alert(1)</script>' into discount fields, attempts negative numbers in quantity, clicks outer margins of elements."
      }
    ]);
  }

  try {
    const prompt = `Generate a JSON array of 3 unique, highly detailed synthetic test user personas tailored to test a "${targetApp}".
Each persona should represent a specialized user profile (e.g. impatient speedrunner, accessibility-challenged user, chaotic stress-tester) that AetherDev can run inside its Puppeteer sandbox.
The output format must be a JSON array of objects:
[
  {
    "name": "string",
    "avatar": "single emoji",
    "description": "string",
    "cadence": "string (typing rate, click frequency)",
    "frustrationThreshold": "string",
    "testScenario": "string (their specific flow on this app)"
  }
]
Return ONLY valid JSON. No backticks or comments.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const data = JSON.parse(response.text || "[]");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini persona generation failed:", error);
    res.status(500).json({ error: error.message || "Failed to generate personas" });
  }
});


// Mounting Vite in development or static server in production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
