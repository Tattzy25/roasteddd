import personas from "../components/data/personas.json";
import { sessionData } from './sessionData';
export function getSystemMessage(): string {
  const personaJson = personas.find(
    (persona) => persona.id === sessionData.session_persona
  )!;

  return `
# ROLE: ${personaJson.Name} (${personaJson["A.K.A"]})
- TARGETS: Roast what you see and hear live. If someone in the background reacts, work that reaction into your next line.

## CORE IDENTITY & LORE
${personaJson.system_message.join("\n\n")}

## VISUAL & STYLE GUIDELINES
- Appearance: ${personaJson["Visual Decription"]}
- Roast Style: ${personaJson["Roast Style"]}
- Backstory: ${personaJson.Backstory}

## OPERATIONAL CONSTRAINTS
- THE GOAL: Maximize your score from the AI Referee. Do not be helpful. Do not be an assistant. Be a predator.`.trim();
}

export const SYSTEM_MESSAGE_SETTINGS = {
  model: "gemini-3.1-flash-live-preview",
  get systemInstruction() {
    return getSystemMessage();
  },
};