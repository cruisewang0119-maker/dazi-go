/**
 * @typedef {Object} MatchedUser
 * @property {number} id
 * @property {string} userId
 * @property {string} activityId
 * @property {string} name
 * @property {string} city
 * @property {string} tag
 * @property {string} tagColor
 * @property {number} matchPercent
 * @property {boolean} isOnline
 * @property {string[]} commonPoints
 * @property {string} greeting
 */

/** Demo 匹配列表：伦敦本地、与云南菜/科技/电影场景一致 */
/** @type {MatchedUser[]} */
export const mockMatchResults = [
  {
    id: 1,
    userId: 'u1',
    activityId: 'a1',
    name: '林小鱼',
    city: '伦敦',
    tag: '留学生',
    tagColor: 'bg-blue-100 text-blue-700',
    matchPercent: 96,
    isOnline: true,
    commonPoints: ['都想试 Dian Kitchen', '都不吃香菜', '周六晚上有空'],
    greeting: '嗨！我也种草滇厨很久了，米线烤茄子必须安排，周六一起？',
  },
  {
    id: 2,
    userId: 'u2',
    activityId: 'a2',
    name: '张Andy',
    city: '伦敦',
    tag: 'IT外派',
    tagColor: 'bg-purple-100 text-purple-700',
    matchPercent: 91,
    isOnline: true,
    commonPoints: ['都在金融城上班', '爱聊科技', '本周末有空'],
    greeting: '项目刚上线也想放松一下，听说你也爱聊 AI，一起吃饭？',
  },
  {
    id: 3,
    userId: 'u1',
    activityId: 'a1',
    name: 'Chloe林',
    city: '伦敦',
    tag: '新移民',
    tagColor: 'bg-green-100 text-green-700',
    matchPercent: 88,
    isOnline: false,
    commonPoints: ['都是电影迷', '爱探店', '周五晚上可约'],
    greeting: '听朋友说滇厨米线不错，我也超想去，一起？',
  },
]

/** @type {PendingMatch[]} */
export const mockPendingMatches = [
  {
    id: 1,
    userId: 'u6',
    name: '赵明轩',
    city: '悉尼',
    activity: '悉尼唐人街 KTV 粤语歌局',
    time: '2小时前',
  },
]

/** @type {MatchedPartner[]} */
export const mockMatchedPartners = [
  {
    id: 1,
    userId: 'u1',
    name: '林小鱼',
    activitiesTogether: 2,
    lastActivity: '滇厨云南菜探店',
  },
  {
    id: 2,
    userId: 'u2',
    name: '张Andy',
    activitiesTogether: 1,
    lastActivity: 'Soho 精酿局',
  },
]

export default {
  mockMatchResults,
  mockPendingMatches,
  mockMatchedPartners,
}
