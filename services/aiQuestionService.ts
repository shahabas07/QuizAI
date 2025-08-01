import { OPENROUTER_API_KEY } from 'react-native-dotenv';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface AIQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

export type Question = AIQuestion;

export async function generateQuestions(
  topic: string,
  difficulty: Difficulty,
  count: number = 5
): Promise<AIQuestion[]> {
  const prompt = `
Generate ${count} multiple-choice quiz questions about "${topic}" for a ${difficulty} learner.
Each question should include:
- "question": string
- "options": string[4]
- "correct": number (index of correct option)
- "explanation": string
Note: The difficulty level should be reflected in the complexity of the questions and options.
IMPORTANT: Respond ONLY with a raw JSON array (no extra text, no code blocks), like this:
[
  {
    "question": "Wh questions  ...?",
    "options": ["A", "B", "C", "D"],
    "correct": 2,
    "explanation": "..."
  }
]
`;
  // console.log('🔵 Sending prompt to OPENROUTER:', prompt);

  const response = await fetch(OPENROUTER_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 1200,
    }),
  });

  if (!response.ok) {
    console.log(response);
    throw new Error('Failed to fetch questions from OPENROUTER');
    
  }

  const data = await response.json();
  let content = data.choices?.[0]?.message?.content ?? '';

  try {
    content = content.trim();

    if (content.startsWith('```json')) {
      content = content.replace(/^```json/, '').replace(/```$/, '').trim();
    } else if (content.startsWith('```')) {
      content = content.replace(/^```/, '').replace(/```$/, '').trim();
    }

    const questions: AIQuestion[] = JSON.parse(content);
    return questions;
  } catch (error) {
    console.error('🔴 Failed to parse AI response:\n', content);
    throw new Error('AI response could not be parsed as valid questions');
  }
}

export const aiQuestionService = {
  generateQuestions,
};
