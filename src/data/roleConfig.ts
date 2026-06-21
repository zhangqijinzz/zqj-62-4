import type { UserRole, FragmentCategory } from '@/types'

export interface RoleConfig {
  role: UserRole
  emoji: string
  tagline: string
  description: string
  primaryColor: string
  primaryBgColor: string
  heroBadge: string
  heroTitle: string[]
  heroSubtitle: string
  featureWeights: Record<string, number>
  recommendedCategories: FragmentCategory[]
  scannerAngleLabel: string
  communityWeight: number
  avatarSuggestion: string
}

export const roleConfigs: Record<UserRole, RoleConfig> = {
  '流动少年': {
    role: '流动少年',
    emoji: '🧑',
    tagline: '献给在城市边缘长大的你',
    description: '转过学、搬过家，在城中村的巷子里留下过奔跑的脚印。这里的每一块招牌，都藏着你熟悉的童年记忆。',
    primaryColor: 'bg-neon-orange',
    primaryBgColor: 'bg-neon-orange/15',
    heroBadge: '✨ 献给在城市边缘长大的你',
    heroTitle: ['城中村', '少年', '街头', '博物馆'],
    heroSubtitle: '在这里，每一块招牌都有故事，每一次搬家都是成长，每一条小巷都是属于你的专属记忆。',
    featureWeights: {
      '/scanner': 1.2,
      '/packing': 1.5,
      '/parkour': 1.3,
      '/identity': 1.4,
    },
    recommendedCategories: ['迁徙', '教育', '家庭', '挑战', '友情', '兴趣'],
    scannerAngleLabel: '少年视角',
    communityWeight: 1.5,
    avatarSuggestion: '🧑',
  },
  '本地邻里': {
    role: '本地邻里',
    emoji: '🏘️',
    tagline: '见证这里的日升月落',
    description: '在这里生活了几十年，看着巷子一天天变样。你是这片街区活的历史书，每一个老招牌背后都有你认识的人。',
    primaryColor: 'bg-alley-green text-white',
    primaryBgColor: 'bg-alley-green/15',
    heroBadge: '🏘️ 老街坊的城市记忆',
    heroTitle: ['我住的', '巷子', '街头', '博物馆'],
    heroSubtitle: '你在这里买菜、理发、唠家常，看着孩子们在巷口奔跑。这里的一砖一瓦，都是你生活的见证。',
    featureWeights: {
      '/scanner': 1.5,
      '/packing': 0.9,
      '/parkour': 0.8,
      '/identity': 1.1,
    },
    recommendedCategories: ['家庭', '友情', '兴趣', '挑战', '教育', '迁徙'],
    scannerAngleLabel: '邻里视角',
    communityWeight: 1.2,
    avatarSuggestion: '👴',
  },
  '城市访客': {
    role: '城市访客',
    emoji: '🧳',
    tagline: '用陌生人的眼光发现美',
    description: '第一次走进城中村，对这里的一切都充满好奇。错综复杂的巷道、五光十色的招牌，都是你镜头里的宝藏。',
    primaryColor: 'bg-electric-teal',
    primaryBgColor: 'bg-electric-teal/15',
    heroBadge: '🧳 探索城市的隐藏角落',
    heroTitle: ['城中村里', '发现', '街头', '博物馆'],
    heroSubtitle: '拐进一条不起眼的小巷，仿佛穿越到了另一个世界。这里有最地道的生活气息，和最真实的城市故事。',
    featureWeights: {
      '/scanner': 1.6,
      '/packing': 0.7,
      '/parkour': 1.1,
      '/identity': 0.9,
    },
    recommendedCategories: ['兴趣', '友情', '迁徙', '挑战', '教育', '家庭'],
    scannerAngleLabel: '访客视角',
    communityWeight: 0.9,
    avatarSuggestion: '📷',
  },
  '志愿者': {
    role: '志愿者',
    emoji: '🤝',
    tagline: '让更多故事被看见',
    description: '你曾在这里支教、调研或提供帮助，和孩子们建立了深厚的联系。你希望记录下这些故事，让更多人关注这个群体。',
    primaryColor: 'bg-neon-pink',
    primaryBgColor: 'bg-neon-pink/15',
    heroBadge: '🤝 记录与陪伴的旅程',
    heroTitle: ['一起', '书写', '街头', '博物馆'],
    heroSubtitle: '每一次家访、每一堂课、每一次深夜长谈，都让你对这里有了更深的理解。让我们把这些温暖的故事保存下来。',
    featureWeights: {
      '/scanner': 1.1,
      '/packing': 1.2,
      '/parkour': 0.9,
      '/identity': 1.6,
    },
    recommendedCategories: ['教育', '挑战', '家庭', '友情', '迁徙', '兴趣'],
    scannerAngleLabel: '志愿者视角',
    communityWeight: 1.3,
    avatarSuggestion: '💚',
  },
}

export const roleList: UserRole[] = ['流动少年', '本地邻里', '城市访客', '志愿者']

export function getRoleConfig(role?: UserRole | null): RoleConfig {
  const safeRole = role ?? '流动少年'
  return roleConfigs[safeRole] ?? roleConfigs['流动少年']
}

export function sortFeaturesByRole<T extends { path: string }>(
  features: T[],
  role: UserRole,
): T[] {
  const config = getRoleConfig(role)
  return [...features].sort((a, b) => {
    const weightA = config.featureWeights[a.path] ?? 1
    const weightB = config.featureWeights[b.path] ?? 1
    return weightB - weightA
  })
}
