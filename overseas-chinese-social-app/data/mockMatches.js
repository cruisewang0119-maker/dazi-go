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

/**
 * @typedef {Object} PendingMatch
 * @property {number} id
 * @property {string} userId
 * @property {string} name
 * @property {string} city
 * @property {string} activity
 * @property {string} time
 */

/**
 * @typedef {Object} MatchedPartner
 * @property {number} id
 * @property {string} userId
 * @property {string} name
 * @property {number} activitiesTogether
 * @property {string} lastActivity
 */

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
    commonPoints: ['都在金融城上班', '爱精酿', '周五晚上可约'],
    greeting: '项目刚上线也想喝一杯，Soho 那家 BrewDog 走起？',
  },
  {
    id: 3,
    userId: 'u3',
    activityId: 'a3',
    name: '陈雨桐',
    city: '纽约',
    tag: '金融',
    tagColor: 'bg-amber-100 text-amber-700',
    matchPercent: 94,
    isOnline: false,
    commonPoints: ['法拉盛火锅局', '能吃辣', '预算相近'],
    greeting: '海底捞已订位！特辣九宫格等你，周三下班见～',
  },
  {
    id: 4,
    userId: 'u4',
    activityId: 'a4',
    name: '王Leo',
    city: '纽约',
    tag: '留学生',
    tagColor: 'bg-blue-100 text-blue-700',
    matchPercent: 88,
    isOnline: true,
    commonPoints: ['NYU 期末周', '爱东村深夜食堂', '可一起刷夜'],
    greeting: '期末一起熬！Ichiran 吃完去 Bobst，互相监督不摆烂。',
  },
  {
    id: 5,
    userId: 'u5',
    activityId: 'a5',
    name: '李思琪',
    city: '悉尼',
    tag: '医疗',
    tagColor: 'bg-rose-100 text-rose-700',
    matchPercent: 92,
    isOnline: true,
    commonPoints: ['休班想饮茶', '爱粤菜', '悉尼唐人街'],
    greeting: '下夜班终于能休息了，金唐饮茶走起，聊聊解解压？',
  },
  {
    id: 6,
    userId: 'u7',
    activityId: 'a7',
    name: '周婉清',
    city: '多伦多',
    tag: '金融',
    tagColor: 'bg-teal-100 text-teal-700',
    matchPercent: 89,
    isOnline: true,
    commonPoints: ['北约克火锅', '冬天取暖局', '姐妹聊天'],
    greeting: '降温了必须小龙坎！毛肚鸭血安排上，周六见～',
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
  {
    id: 2,
    userId: 'u8',
    name: '刘子豪',
    city: '多伦多',
    activity: '万锦湘菜馆写论文饭搭子',
    time: '5小时前',
  },
  {
    id: 3,
    userId: 'u10',
    name: '吴浩然',
    city: '新加坡',
    activity: '东海岸 Jumbo 辣椒螃蟹',
    time: '昨天',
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
  {
    id: 3,
    userId: 'u5',
    name: '李思琪',
    activitiesTogether: 3,
    lastActivity: '金唐早茶',
  },
]

export default {
  mockMatchResults,
  mockPendingMatches,
  mockMatchedPartners,
}
