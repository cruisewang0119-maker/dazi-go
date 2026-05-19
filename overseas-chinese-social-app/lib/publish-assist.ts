export interface PublishAssistResult {
  activityType: string
  timePreference: string
  location: string
  budget: string
  vibeTag: string
  title: string
}

const ACTIVITY_LABEL_TO_ID: Record<string, string> = {
  吃饭: 'eat',
  喝酒: 'drink',
  咖啡: 'coffee',
  看展: 'exhibition',
  KTV: 'ktv',
  其他: 'other',
}

const TIME_LABEL_TO_ID: Record<string, string> = {
  今天: 'today',
  明天: 'tomorrow',
  本周末: 'weekend',
}

const BUDGET_LABEL_TO_ID: Record<string, string> = {
  低: 'low',
  中: 'mid',
  高: 'high',
}

const VALID_VIBE_TAGS = [
  '随性聊天型',
  '深度交流型',
  '只吃饭不尬聊型',
  '探店打卡型',
] as const

export function parsePublishAssistJson(raw: string): PublishAssistResult | null {
  try {
    const cleaned = raw
      .replace(/```json\s*/gi, '')
      .replace(/```\s*/g, '')
      .trim()
    const match = cleaned.match(/\{[\s\S]*\}/)
    if (!match) return null
    return JSON.parse(match[0]) as PublishAssistResult
  } catch {
    return null
  }
}

export function mapPublishAssistToForm(parsed: PublishAssistResult) {
  const activityTypeId =
    ACTIVITY_LABEL_TO_ID[parsed.activityType?.trim()] ??
    Object.entries(ACTIVITY_LABEL_TO_ID).find(([label]) =>
      parsed.activityType?.includes(label),
    )?.[1] ??
    null

  const timeId =
    TIME_LABEL_TO_ID[parsed.timePreference?.trim()] ??
    Object.entries(TIME_LABEL_TO_ID).find(([label]) =>
      parsed.timePreference?.includes(label),
    )?.[1] ??
    null

  const budgetId =
    BUDGET_LABEL_TO_ID[parsed.budget?.trim()] ??
    Object.entries(BUDGET_LABEL_TO_ID).find(([label]) =>
      parsed.budget?.includes(label),
    )?.[1] ??
    null

  const vibeTag = VALID_VIBE_TAGS.find(
    (tag) => tag === parsed.vibeTag?.trim() || parsed.vibeTag?.includes(tag),
  )

  return {
    selectedType: activityTypeId,
    selectedDate: timeId,
    location: parsed.location?.trim() || '',
    selectedBudget: budgetId,
    vibeTag: vibeTag ?? null,
    title: parsed.title?.trim().slice(0, 20) || '',
  }
}

export function inferPublishAssistFallback(description: string): PublishAssistResult {
  let activityType = '其他'
  if (/火锅|吃饭|餐厅|菜|饭|探店|brunch/i.test(description)) activityType = '吃饭'
  else if (/酒|精酿|喝|bar/i.test(description)) activityType = '喝酒'
  else if (/咖啡|奶茶|茶/i.test(description)) activityType = '咖啡'
  else if (/展|博物馆|看展/i.test(description)) activityType = '看展'
  else if (/KTV|唱歌|歌/i.test(description)) activityType = 'KTV'

  let timePreference = '本周末'
  if (/今天|今晚/.test(description)) timePreference = '今天'
  else if (/明天/.test(description)) timePreference = '明天'

  let budget = '中'
  if (/£20以下|便宜|低预算|20以下/.test(description)) budget = '低'
  else if (/£50|50\+|高消费|不差钱/.test(description)) budget = '高'

  let vibeTag = '随性聊天型'
  if (/深度|认真聊|交流|科技|电影/.test(description)) vibeTag = '深度交流型'
  else if (/不尬聊|安静|吃饭为主/.test(description)) vibeTag = '只吃饭不尬聊型'
  else if (/打卡|拍照|探店/.test(description)) vibeTag = '探店打卡型'

  const cities = ['伦敦', '纽约', '悉尼', '多伦多', '新加坡', 'Shoreditch', 'Soho']
  const foundCity = description.includes('Shoreditch')
    ? '伦敦 Shoreditch'
    : cities.find((c) => description.includes(c)) ?? '伦敦'

  const title = /云南菜/.test(description)
    ? '伦敦云南菜探店，科技电影搭子'
    : description.slice(0, 20)

  return {
    activityType,
    timePreference,
    location: foundCity,
    budget,
    vibeTag,
    title,
  }
}

export async function fetchPublishAssist(
  description: string,
): Promise<{ data: ReturnType<typeof mapPublishAssistToForm>; fromFallback: boolean }> {
  const { isDemoPublishText, getDemoPublishAssistForm } = await import('@/lib/demo-data')
  if (isDemoPublishText(description)) {
    return { data: getDemoPublishAssistForm(), fromFallback: false }
  }

  try {
    const res = await fetch('/api/publish-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description }),
    })

    const json = (await res.json()) as {
      result?: PublishAssistResult
      fromFallback?: boolean
    }

    if (json.result) {
      return { data: mapPublishAssistToForm(json.result), fromFallback: !!json.fromFallback }
    }
  } catch {
    // fallback below
  }

  const fallback = inferPublishAssistFallback(description)
  return { data: mapPublishAssistToForm(fallback), fromFallback: true }
}
