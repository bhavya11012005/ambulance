import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeEmergency(transcript: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The following is an emergency description from a user: "${transcript}". 
Analyze the situation and determine the necessary emergency response.`,
      config: {
        responseMimeType: 'application/json',
        systemInstruction: `You are an intelligent emergency triage system. 
Analyze the user's transcript to determine the severity and the type of ambulance/response needed.
Possible Ambulance Types: 
- "ICU Ambulance" (for severe, life-threatening like heart attack, severe accident, stroke)
- "Basic Ambulance" (for non-life threatening, fever, minor injuries)
- "Fire Brigade" (for fires)
- "Police" (for crime, security threats)

Keep the summary short.`,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ambulanceType: {
              type: Type.STRING,
              description: 'The type of response needed (e.g., ICU Ambulance, Basic Ambulance, etc.)',
            },
            severity: {
              type: Type.STRING,
              description: 'Severity level: Critical, High, Moderate, Low',
            },
            summary: {
              type: Type.STRING,
              description: 'A 1-2 sentence brief clinical summary of the reported issue.',
            },
            department: {
              type: Type.STRING,
              description: 'Target hospital department (e.g., Cardiology, Trauma, General, etc.)'
            }
          },
          required: ['ambulanceType', 'severity', 'summary', 'department'],
        },
      },
    });

    const jsonStr = response.text?.trim() || '{}';
    return JSON.parse(jsonStr);
  } catch (err) {
    console.error('Error analyzing emergency with Gemini:', err);
    // Fallback response for demo safety in case of quota/api issues
    return {
      ambulanceType: 'Basic Ambulance (Fallback)',
      severity: 'Moderate',
      summary: transcript,
      department: 'General'
    };
  }
}

export async function chatSupportHandler(messages: {from: string, text: string}[], message: string) {
  try {
    const history = messages.map(m => ({
      role: m.from === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));
    
    history.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history,
      config: {
        systemInstruction: `You are an AI medical dispatch support agent for OneTap SOS.
Be calm, empathetic, and succinct (1-2 sentences). 
If it is a critical emergency, advise them to wait for the assigned ambulance or call 112.`
      }
    });

    return response.text || "Connecting you to a human agent... Please hold.";
  } catch (err) {
    console.error('Error with chat support:', err);
    return "I'm having trouble connecting to the network right now. Please call 1800-123-4567 for immediate assistance.";
  }
}
