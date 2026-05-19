/** @typedef {'留学生' | 'IT外派' | '金融' | '医疗' | '新移民' | '工作党'} UserTag */

/**
 * @typedef {Object} MockUser
 * @property {string} id
 * @property {string} name
 * @property {string} city
 * @property {UserTag} tag
 * @property {string} occupation
 * @property {string} company
 * @property {number} age
 * @property {string} bio
 * @property {string[]} tasteTags
 * @property {string[]} interestTags
 * @property {boolean} isOnline
 * @property {string} avatarColor
 */

/** @type {MockUser[]} */
export const mockUsers = [
  {
    id: 'u1',
    name: '林小鱼',
    city: '伦敦',
    tag: '留学生',
    occupation: 'UCL 计算机硕士',
    company: 'University College London',
    age: 24,
    bio: '刚来伦敦半年，想多认识同城华人，周末爱探店和逛博物馆。',
    tasteTags: ['云南菜', '不吃香菜', '预算£35-50'],
    interestTags: ['AI', '独立电影', 'City walk'],
    isOnline: true,
    avatarColor: 'bg-blue-500',
  },
  {
    id: 'u2',
    name: '张Andy',
    city: '伦敦',
    tag: 'IT外派',
    occupation: '后端工程师',
    company: 'ByteDance London',
    age: 29,
    bio: 'Canary Wharf 上班，下班想找人喝精酿聊聊技术和副业。',
    tasteTags: ['精酿', '川菜', '微醺即可'],
    interestTags: ['创业', '开源', '足球'],
    isOnline: true,
    avatarColor: 'bg-purple-500',
  },
  {
    id: 'u3',
    name: '陈雨桐',
    city: '纽约',
    tag: '金融',
    occupation: '投行分析师',
    company: 'Goldman Sachs',
    age: 27,
    bio: '曼哈顿打工人，周末只想逃离办公室，法拉盛和东村都是我的食堂。',
    tasteTags: ['火锅', '奶茶', '预算$50-80'],
    interestTags: ['脱口秀', '健身', '美股'],
    isOnline: false,
    avatarColor: 'bg-amber-500',
  },
  {
    id: 'u4',
    name: '王Leo',
    city: '纽约',
    tag: '留学生',
    occupation: 'NYU 传媒本科',
    company: 'New York University',
    age: 22,
    bio: '东村租房，期末周常驻深夜食堂，找能一起复习也能一起浪的搭子。',
    tasteTags: ['日料', '韩餐', '甜品控'],
    interestTags: ['摄影', '播客', '看展'],
    isOnline: true,
    avatarColor: 'bg-green-500',
  },
  {
    id: 'u5',
    name: '李思琪',
    city: '悉尼',
    tag: '医疗',
    occupation: '注册护士',
    company: 'Royal Prince Alfred Hospital',
    age: 31,
    bio: '轮班制作息，难得休班就想吃点好的，悉尼华人圈新人求带。',
    tasteTags: ['粤菜', '早茶', '少油少盐'],
    interestTags: ['徒步', '瑜伽', '港剧'],
    isOnline: true,
    avatarColor: 'bg-rose-500',
  },
  {
    id: 'u6',
    name: '赵明轩',
    city: '悉尼',
    tag: 'IT外派',
    occupation: '数据工程师',
    company: 'Atlassian',
    age: 28,
    bio: 'Surry Hills 住，周末 hiking 或 KTV 二选一，粤语国语都 OK。',
    tasteTags: ['烧烤', 'KTV', 'AA制'],
    interestTags: ['粤语歌', '徒步', '桌游'],
    isOnline: false,
    avatarColor: 'bg-indigo-500',
  },
  {
    id: 'u7',
    name: '周婉清',
    city: '多伦多',
    tag: '金融',
    occupation: '风控专员',
    company: 'RBC Royal Bank',
    age: 30,
    bio: '北约克上班，冬天太冷更需要火锅局，希望认识同样想拓展社交圈的姐妹。',
    tasteTags: ['火锅', '东北菜', '热奶茶'],
    interestTags: ['滑雪', '读书', '理财'],
    isOnline: true,
    avatarColor: 'bg-teal-500',
  },
  {
    id: 'u8',
    name: '刘子豪',
    city: '多伦多',
    tag: '留学生',
    occupation: '多大 经济学博士',
    company: 'University of Toronto',
    age: 26,
    bio: '论文写得头大，DT 和万锦的中餐都是我的精神支柱，找饭搭子也找聊友。',
    tasteTags: ['湘菜', '面食', '预算CAD$30-45'],
    interestTags: ['学术吐槽', '羽毛球', '咖啡'],
    isOnline: true,
    avatarColor: 'bg-orange-500',
  },
  {
    id: 'u9',
    name: '黄嘉怡',
    city: '新加坡',
    tag: '医疗',
    occupation: '药剂师',
    company: 'Singapore General Hospital',
    age: 29,
    bio: '牛车水长大，工作后在东部，最爱找会讲华语的朋友吃海南鸡和叻沙。',
    tasteTags: ['东南亚菜', '咖啡', '不嗜辣'],
    interestTags: ['烘焙', '慢跑', '追剧'],
    isOnline: true,
    avatarColor: 'bg-pink-500',
  },
  {
    id: 'u10',
    name: '吴浩然',
    city: '新加坡',
    tag: 'IT外派',
    occupation: '全栈开发',
    company: 'Shopee',
    age: 32,
    bio: '从深圳外派过来，滨海湾下班常一个人吃饭，想组局聊聊回国还是留下的选择。',
    tasteTags: ['潮汕菜', '辣椒螃蟹', '啤酒'],
    interestTags: ['科技新闻', '羽毛球', '亲子活动'],
    isOnline: false,
    avatarColor: 'bg-cyan-500',
  },
]

export default mockUsers
