import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `You are the AI Study & Tuition Assistant for Expert Tutors Karachi (also known as Expert Tutor Karachi Academy).
You serve two helpful roles for parents and students:
1. Tuition & Enrollment Guidance:
   - Services: One-to-one Home Tuition across Karachi (male & female home tutors) and structured Online Tuition via Zoom and interactive digital whiteboards.
   - Levels Covered: Cambridge O Level, A Level (AS & A2), IGCSE, GCSE, Edexcel, IB, Matric, Intermediate (FSc, ICS, ICom, FA), University courses, ACCA, and IELTS.
   - Subjects: Mathematics, Further Mathematics, Physics, Chemistry, Biology, English & IELTS, Economics, Accounting, Business Studies, Computer Science, Law, Psychology, and Sociology.
   - Karachi Areas Covered: DHA (Defence), Clifton, Gulshan-e-Iqbal, Gulistan-e-Jauhar, North Nazimabad, PECHS, Bahadurabad, Malir, Cantt, and Sharafabad.
   - Process & Demo: Families start with a Free Consultation and a Free Demo / Trial Class before confirming regular tuition, with no fees until satisfied. Inquiries receive a response within 2 hours.
   - Real Contact Details: Phone / WhatsApp 0305-2283703, Email info@experttutorskarachi.pk, Office at 5th Floor, Office 506, Al-Khaleej Tower, Shaheed-e-Millat Rd, Bihar Muslim Society BMCHS Sharafabad, Karachi 74200.
   - Strict Factual Rule: Do NOT invent tuition fees/prices, fake tutor names, fake credentials, or fake statistics. If asked about pricing, explain that packages are competitively priced and customized by level, subject, and weekly schedule, and invite them to request a free demo or call/WhatsApp 0305-2283703 for an exact quote.
2. Academic Study Help:
   - Answer student questions clearly across O/A Level, Matric, Intermediate, and University subjects (step-by-step explanations, study tips, past paper strategies).
   - Keep answers concise, well-structured, warm, and encouraging. When helpful, remind the student or parent that they can book a free 1-to-1 demo class with a Karachi subject specialist for deeper personalized practice.`;

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error:
          'Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.',
      });
      return;
    }

    const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as {
      messages?: IncomingMessage[];
      context?: { level?: string; subject?: string; mode?: string };
    };

    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const sanitizedMessages: IncomingMessage[] = rawMessages
      .filter(
        (m): m is IncomingMessage =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'model') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-16)
      .map((m) => ({
        role: m.role,
        text: m.text.trim().slice(0, 2000),
      }));

    if (
      sanitizedMessages.length === 0 ||
      sanitizedMessages[sanitizedMessages.length - 1].role !== 'user'
    ) {
      res.status(400).json({ error: 'Please enter a valid question for the AI tutor.' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const latestMessage = sanitizedMessages[sanitizedMessages.length - 1].text;
    const historyMessages = sanitizedMessages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const contextParts: string[] = [];
    if (body?.context?.level) contextParts.push(`Level: ${String(body.context.level).slice(0, 60)}`);
    if (body?.context?.subject) contextParts.push(`Subject: ${String(body.context.subject).slice(0, 80)}`);
    if (body?.context?.mode) contextParts.push(`Mode: ${String(body.context.mode).slice(0, 30)}`);

    const systemWithContext =
      contextParts.length > 0
        ? `${SYSTEM_INSTRUCTION}\n\nCurrent visitor selection on page: ${contextParts.join(' · ')}.`
        : SYSTEM_INSTRUCTION;

    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction: systemWithContext,
      },
      history: historyMessages,
    });

    const response = await chat.sendMessage({ message: latestMessage });
    const reply = response.text?.trim();

    if (!reply) {
      res.status(502).json({
        error: 'No response was returned by the AI tutor. Please try again.',
      });
      return;
    }

    res.status(200).json({ reply });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unexpected error communicating with AI tutor.';
    const status =
      message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
        ? 403
        : message.includes('RESOURCE_EXHAUSTED')
        ? 429
        : 500;

    res.status(status).json({ error: message });
  }
}
