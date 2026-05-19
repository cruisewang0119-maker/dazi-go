/** 当前登录用户 Profile（与「我的」页展示一致） */
export const currentUserProfile = {
  id: 'me',
  name: '小林同学',
  city: '伦敦',
  tag: '留学生' as const,
  interestTags: ['AI', '独立电影', 'City walk', '探店', '科技'],
  tasteTags: ['云南菜', '不吃香菜', '预算£35-50'],
}

export type CurrentUserProfile = typeof currentUserProfile
