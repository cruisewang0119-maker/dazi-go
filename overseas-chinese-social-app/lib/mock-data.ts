export interface Activity {
  id: string
  user: {
    name: string
    tag: '留学生' | '新移民' | '外派' | '工作党' | '陪读妈妈'
  }
  title: string
  time: string
  location: string
  spotsLeft: number
  tasteTags: string[]
  interestTags: string[]
  city: string
  category: string
}

export const mockActivities: Activity[] = [
  {
    id: '1',
    user: { name: '小鱼儿', tag: '留学生' },
    title: '想找人一起试伦敦新开的云南菜，米线和烤茄子必点',
    time: '周六晚7点',
    location: 'Shoreditch',
    spotsLeft: 2,
    tasteTags: ['云南菜', '不吃香菜', '预算£40'],
    interestTags: ['聊科技', '电影迷'],
    city: '伦敦',
    category: '吃饭'
  },
  {
    id: '2',
    user: { name: 'Andy张', tag: '外派' },
    title: '周末有人一起去Soho喝精酿吗？找几个聊得来的朋友',
    time: '周五晚8点',
    location: 'Soho',
    spotsLeft: 3,
    tasteTags: ['精酿爱好者', '微醺即可'],
    interestTags: ['创业', '投资'],
    city: '伦敦',
    category: '喝酒'
  },
  {
    id: '3',
    user: { name: '奶茶妹', tag: '新移民' },
    title: '纽约法拉盛探店！听说开了家正宗台湾奶茶店',
    time: '周日下午3点',
    location: 'Flushing',
    spotsLeft: 1,
    tasteTags: ['奶茶控', '甜食'],
    interestTags: ['拍照打卡', '美食博主'],
    city: '纽约',
    category: '咖啡'
  },
  {
    id: '4',
    user: { name: '艺术青年Leo', tag: '留学生' },
    title: '大英博物馆中国馆深度游，想找懂历史的朋友一起逛',
    time: '周六上午10点',
    location: 'Bloomsbury',
    spotsLeft: 4,
    tasteTags: ['预算免费'],
    interestTags: ['历史控', '摄影爱好者'],
    city: '伦敦',
    category: '看展'
  },
  {
    id: '5',
    user: { name: '歌王小陈', tag: '工作党' },
    title: '悉尼华人KTV包厢已订好！就差会唱粤语歌的',
    time: '周六晚7点',
    location: 'Chinatown Sydney',
    spotsLeft: 2,
    tasteTags: ['AA制', '预算$50'],
    interestTags: ['粤语歌', '港乐迷'],
    city: '悉尼',
    category: 'KTV'
  },
  {
    id: '6',
    user: { name: '川妹子小辣', tag: '新移民' },
    title: '曼哈顿火锅局！能吃辣的来，九宫格走起',
    time: '下周三晚6点半',
    location: 'Midtown',
    spotsLeft: 3,
    tasteTags: ['川菜控', '特辣', '预算$60'],
    interestTags: ['吐槽大会', '脱口秀'],
    city: '纽约',
    category: '吃饭'
  },
  {
    id: '7',
    user: { name: 'Coffee达人Emily', tag: '外派' },
    title: '伦敦小众咖啡馆打卡，找拍照好看的那种',
    time: '周日下午2点',
    location: 'Notting Hill',
    spotsLeft: 1,
    tasteTags: ['手冲咖啡', '燕麦奶'],
    interestTags: ['ins风', '设计师'],
    city: '伦敦',
    category: '咖啡'
  },
  {
    id: '8',
    user: { name: '悉尼Lisa妈妈', tag: '陪读妈妈' },
    title: '带娃的妈妈们一起brunch吧！可以聊聊育儿经',
    time: '周六上午11点',
    location: 'Bondi Beach',
    spotsLeft: 2,
    tasteTags: ['亲子友好', '预算$40'],
    interestTags: ['育儿交流', '学区房'],
    city: '悉尼',
    category: '吃饭'
  },
  {
    id: '9',
    user: { name: '夜猫子小王', tag: '留学生' },
    title: 'NYU附近深夜食堂约起来，期末一起熬夜复习',
    time: '周四晚10点',
    location: 'East Village',
    spotsLeft: 4,
    tasteTags: ['日料控', '拉面'],
    interestTags: ['考试周', '互相监督'],
    city: '纽约',
    category: '其他'
  },
  {
    id: '10',
    user: { name: '健身达人Mike', tag: '工作党' },
    title: '健身完一起吃健康餐，City附近求组队',
    time: '工作日晚7点',
    location: 'Liverpool Street',
    spotsLeft: 1,
    tasteTags: ['低卡', '高蛋白', '预算£25'],
    interestTags: ['健身打卡', '增肌减脂'],
    city: '伦敦',
    category: '吃饭'
  }
]
