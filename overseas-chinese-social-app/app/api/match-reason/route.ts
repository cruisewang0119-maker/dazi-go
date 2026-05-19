import { NextResponse } from 'next/server'
import { callDeepSeekChat } from '@/lib/deepseek'
import {
  buildFallbackMatchReason,
  type MatchReasonRequest,
} from '@/lib/match-reason'

const SYSTEM_PROMPT = `你是搭子GO的智能匹配引擎，根据两个用户的信息，
生成一段自然的匹配理由。

要求：
- 中文，2-3句话，像朋友介绍朋友的语气
- 具体说出2个共同点
- 结尾给出一个具体的见面建议
- 不超过60字

输出格式：直接输出文字，不加任何标签或格式`

function buildUserMessage(payload: MatchReasonRequest): string {
  const activityLine = payload.activityTitle
    ? `活动：${payload.activityTitle}（${payload.activityCategory}）`
    : `活动类型：${payload.activityCategory}`

  return `请为以下匹配生成理由：

【我】${payload.myName}，${payload.myTag}，${payload.myCity}
兴趣：${payload.myInterestTags.join('、')}
口味：${payload.myTasteTags.join('、')}

【对方】${payload.theirName}，${payload.theirTag}，${payload.theirCity}
兴趣：${payload.theirInterestTags.join('、')}
已知共同点：${payload.theirCommonPoints.join('、')}

【本次活动】
${activityLine}
时间：${payload.activityTime}
地点：${payload.activityVenue ? `${payload.activityVenue}（${payload.activityLocation}）` : payload.activityLocation}`
}

function trimReason(text: string): string {
  return text.replace(/^["'「]|["'」]$/g, '').trim().slice(0, 80)
}

export async function POST(request: Request) {
  let payload: MatchReasonRequest

  try {
    payload = (await request.json()) as MatchReasonRequest
  } catch {
    return NextResponse.json({
      reason: '你们兴趣相投，活动时间也合适，值得认识一下！',
      fromFallback: true,
    })
  }

  try {
    const content = await callDeepSeekChat(
      SYSTEM_PROMPT,
      buildUserMessage(payload),
      128,
    )

    if (content) {
      return NextResponse.json({
        reason: trimReason(content),
        fromFallback: false,
      })
    }

    throw new Error('Empty DeepSeek response')
  } catch {
    return NextResponse.json({
      reason: buildFallbackMatchReason(payload),
      fromFallback: true,
    })
  }
}
