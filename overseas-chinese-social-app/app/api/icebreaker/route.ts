import { NextResponse } from 'next/server'
import {
  buildFallbackTopics,
  FALLBACK_ICEBREAKER_TOPICS,
  parseIcebreakerLines,
  type IcebreakerRequest,
} from '@/lib/icebreaker'

const SYSTEM_PROMPT = `你是搭子GO App的AI助手，专门帮助海外华人建立友好连接。
根据两个用户的共同点，生成3条自然、友好、有趣的破冰话题建议。
要求：
- 中文输出，语气轻松像朋友发消息
- 每条话题不超过30字
- 结合具体的共同兴趣或本次活动
- 避免过于正式或像机器人
输出格式：直接输出3条，每条一行，不加序号`

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions'
const DEEPSEEK_MODEL = 'deepseek-v4-flash'

function buildUserMessage(payload: IcebreakerRequest): string {
  const venueLine = payload.activityVenue
    ? `活动地点：${payload.activityVenue}（${payload.activityLocation}）`
    : `活动地点：${payload.activityLocation}`

  return `请为以下两位用户生成破冰话题：

我的兴趣标签：${payload.myInterestTags.join('、') || '暂无'}
对方兴趣标签：${payload.theirInterestTags.join('、') || '暂无'}
本次活动类型：${payload.activityCategory}
${venueLine}`
}

export async function POST(request: Request) {
  let payload: IcebreakerRequest

  try {
    payload = (await request.json()) as IcebreakerRequest
  } catch {
    return NextResponse.json({
      topics: FALLBACK_ICEBREAKER_TOPICS,
      fromFallback: true,
    })
  }

  const apiKey = process.env.REACT_APP_DEEP_SEEK_KEY

  if (!apiKey?.trim()) {
    return NextResponse.json({
      topics: buildFallbackTopics(payload),
      fromFallback: true,
    })
  }

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserMessage(payload) },
        ],
        temperature: 0.8,
        max_tokens: 256,
      }),
    })

    if (!response.ok) {
      throw new Error(`DeepSeek API error: ${response.status}`)
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[]
    }

    const content = data.choices?.[0]?.message?.content?.trim()
    const topics = content ? parseIcebreakerLines(content) : []

    if (topics.length >= 1) {
      const result = topics.slice(0, 3)
      while (result.length < 3) {
        result.push(FALLBACK_ICEBREAKER_TOPICS[result.length])
      }
      return NextResponse.json({ topics: result, fromFallback: false })
    }

    throw new Error('Empty response from DeepSeek')
  } catch {
    return NextResponse.json({
      topics: buildFallbackTopics(payload),
      fromFallback: true,
    })
  }
}
