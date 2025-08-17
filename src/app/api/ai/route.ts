import { openrouter } from '@/ai/open-router';
import { tools } from '@/ai/tools';
import { stepCountIs, streamText } from 'ai';
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const { messages } = await request.json();

  const result = streamText({
    model: openrouter.chat('openai/gpt-4o-2024-11-20'),
    tools,
    messages,
    stopWhen: stepCountIs(5),
    toolChoice: 'required',
    // system contém instruções fixas para o comportamento da IA
    system: `
      Sempre responda em markdown sem aspas no início ou fim da mensagem.
    `,
  });

  return result.toTextStreamResponse();
}
