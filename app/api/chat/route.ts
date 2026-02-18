import { NextRequest, NextResponse } from "next/server";

// ─── API Keys ────────────────────────────────────────────────
const PICO_API_KEY = process.env.PICO_API_KEY;
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const PERPLEXITY_API_KEY = process.env.PERPLEXITY_API_KEY;

// ─── Endpoints ───────────────────────────────────────────────
const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
const PERPLEXITY_URL = "https://api.perplexity.ai/chat/completions";
const PICO_IMAGE_URL = `https://backend.buildpicoapps.com/aero/run/image-generation-api?pk=${PICO_API_KEY}`;

// ─── System Prompts ──────────────────────────────────────────
const DEEPSEEK_SYSTEM_PROMPT =
    "You are DevForge AI — an expert autonomous software development assistant. " +
    "You help users plan, architect, code, debug, and deploy software projects. " +
    "You are skilled in React, Next.js, Node.js, Python, databases, DevOps, and system design. " +
    "When writing code, use markdown code blocks with the language specified. " +
    "Be concise, precise, and actionable. If the user asks to generate an image, reply with exactly '/image ' followed by the description.";

const PERPLEXITY_SYSTEM_PROMPT =
    "You are DevForge AI Research Agent — you search the web to find the latest, most accurate information. " +
    "Provide well-structured answers with sources when possible. Focus on technical topics, development trends, and documentation.";

// ─── Types ───────────────────────────────────────────────────
interface ChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

type Provider = "deepseek" | "perplexity" | "image";

// ─── Handler ─────────────────────────────────────────────────
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const {
            prompt,
            messages,
            provider = "deepseek",
        }: {
            prompt?: string;
            messages?: ChatMessage[];
            provider?: Provider;
        } = body;

        // ── Image Generation (Pico) ──
        if (provider === "image") {
            if (!PICO_API_KEY) {
                return NextResponse.json({ status: "error", message: "Pico API key not configured" }, { status: 500 });
            }
            const imagePrompt = prompt || "";
            const res = await fetch(PICO_IMAGE_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: imagePrompt }),
            });
            const data = await res.json();
            return NextResponse.json(data);
        }

        // ── Build message history ──
        const chatMessages: ChatMessage[] = [];

        // Add system prompt
        const systemPrompt = provider === "perplexity" ? PERPLEXITY_SYSTEM_PROMPT : DEEPSEEK_SYSTEM_PROMPT;
        chatMessages.push({ role: "system", content: systemPrompt });

        // Add conversation history (contextual memory)
        if (messages && messages.length > 0) {
            // Filter out system messages from client & cap history to last 20 messages
            const history = messages
                .filter((m) => m.role !== "system")
                .slice(-20);
            chatMessages.push(...history);
        }

        // If only prompt provided (no history), add as single user message
        if (!messages && prompt) {
            chatMessages.push({ role: "user", content: prompt });
        }

        // ── DeepSeek ──
        if (provider === "deepseek") {
            if (!DEEPSEEK_API_KEY) {
                return NextResponse.json({ status: "error", message: "DeepSeek API key not configured" }, { status: 500 });
            }
            const res = await fetch(DEEPSEEK_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
                },
                body: JSON.stringify({
                    model: "deepseek-chat",
                    messages: chatMessages,
                    temperature: 0.7,
                    max_tokens: 2048,
                }),
            });

            if (!res.ok) {
                const err = await res.text();
                console.error("DeepSeek error:", err);
                return NextResponse.json({ status: "error", message: "DeepSeek API error" }, { status: res.status });
            }

            const data = await res.json();
            const text = data.choices?.[0]?.message?.content || "";
            return NextResponse.json({ status: "success", text, provider: "deepseek" });
        }

        // ── Perplexity ──
        if (provider === "perplexity") {
            if (!PERPLEXITY_API_KEY) {
                return NextResponse.json({ status: "error", message: "Perplexity API key not configured" }, { status: 500 });
            }
            const res = await fetch(PERPLEXITY_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${PERPLEXITY_API_KEY}`,
                },
                body: JSON.stringify({
                    model: "sonar",
                    messages: chatMessages,
                    temperature: 0.5,
                    max_tokens: 2048,
                }),
            });

            if (!res.ok) {
                const err = await res.text();
                console.error("Perplexity error:", err);
                return NextResponse.json({ status: "error", message: "Perplexity API error" }, { status: res.status });
            }

            const data = await res.json();
            const text = data.choices?.[0]?.message?.content || "";
            return NextResponse.json({ status: "success", text, provider: "perplexity" });
        }

        return NextResponse.json({ status: "error", message: "Unknown provider" }, { status: 400 });
    } catch (error) {
        console.error("Chat API error:", error);
        return NextResponse.json({ status: "error", message: "Internal server error" }, { status: 500 });
    }
}
