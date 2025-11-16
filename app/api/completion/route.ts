import { generateText } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { OPEN_ROUTER_MODELS } from "@/app/constants/model-names";

const openRouter = createOpenAICompatible({
  apiKey: process.env.OPEN_ROUTER_API_SECRET!,
  name: "openrouter",
  baseURL: "https://openrouter.ai/api/v1",
});

export async function POST(request: Request) {
  console.log(process.env.OPEN_ROUTER_API_SECRET);
  const res = await generateText({
    model: openRouter(OPEN_ROUTER_MODELS.GEMMA_3_4B_IT),
    prompt: "Hello, how are you?",
  });

  return Response.json({ text: res.text });
}
