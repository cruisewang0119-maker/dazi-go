export const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions'
export const DEEPSEEK_MODEL = 'deepseek-v4-flash'

export function getDeepSeekApiKey(): string | undefined {
  return process.env.REACT_APP_DEEP_SEEK_KEY?.trim() || undefined
}

export async function callDeepSeekChat(
  systemPrompt: string,
  userMessage: string,
  maxTokens = 256,
): Promise<string | null> {
  const apiKey = getDeepSeekApiKey()
  if (!apiKey) return null

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: DEEPSEEK_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.75,
      max_tokens: maxTokens,
    }),
  })

  if (!response.ok) return null

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[]
  }

  return data.choices?.[0]?.message?.content?.trim() ?? null
}
