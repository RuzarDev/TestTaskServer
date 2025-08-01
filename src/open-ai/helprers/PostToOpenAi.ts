interface IPostToOpenAi {
  prompt: string;
}

interface OpenAiMessage {
  role: string;
  content: string;
}

interface OpenAiResponse {
  choices: {
    message: OpenAiMessage;
  }[];
}

export async function postToOpenAi({ prompt }: IPostToOpenAi): Promise<string> {
  const response = await fetch(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        max_tokens: 400,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    const errorBody = await response.json();
    console.error('OpenRouter API error:', errorBody);
    throw new Error(errorBody?.error?.message || 'OpenRouter request failed');
  }

  const data: OpenAiResponse = await response.json();
  const messageContent = data.choices?.[0]?.message?.content;

  if (!messageContent) {
    throw new Error('No response from OpenRouter');
  }

  return messageContent;
}
