import { NextResponse } from 'next/server'
import { callDeepSeekChat } from '@/lib/deepseek'
import {
  inferPublishAssistFallback,
  mapPublishAssistToForm,
  parsePublishAssistJson,
  type PublishAssistResult,
} from '@/lib/publish-assist'

const SYSTEM_PROMPT = `用户用自然语言描述了一个搭子活动，
请提取以下信息并以JSON格式返回：
{
  activityType: 吃饭/喝酒/咖啡/看展/KTV/其他,
  timePreference: 今天/明天/本周末,
  location: 提取的城市或区域,
  budget: 低/中/高,
  vibeTag: 从[随性聊天型,深度交流型,只吃饭不尬聊型,探店打卡型]选一个,
  title: 用20字以内重新提炼活动标题
}
只输出JSON，不输出其他内容`

export async function POST(request: Request) {
  let description = ''

  try {
    const body = (await request.json()) as { description?: string }
    description = body.description?.trim() ?? ''
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  if (description.length <= 10) {
    return NextResponse.json({ error: 'Description too short' }, { status: 400 })
  }

  try {
    const content = await callDeepSeekChat(
      SYSTEM_PROMPT,
      `用户描述：\n${description}`,
      256,
    )

    if (content) {
      const parsed = parsePublishAssistJson(content)
      if (parsed) {
        return NextResponse.json({
          result: parsed,
          mapped: mapPublishAssistToForm(parsed),
          fromFallback: false,
        })
      }
    }

    throw new Error('Failed to parse AI response')
  } catch {
    const fallback: PublishAssistResult = inferPublishAssistFallback(description)
    return NextResponse.json({
      result: fallback,
      mapped: mapPublishAssistToForm(fallback),
      fromFallback: true,
    })
  }
}
