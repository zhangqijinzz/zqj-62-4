import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Users } from 'lucide-react'
import PageWrapper from '@/components/PageWrapper'
import Tape from '@/components/Tape'
import { useAppStore } from '@/store/useAppStore'
import { identityFragments } from '@/data/identityFragments'
import { getRoleConfig } from '@/data/roleConfig'

export default function CommunityPage() {
  const identityCards = useAppStore((state) => state.identityCards)
  const currentRole = useAppStore((state) => state.currentRole)
  const roleConfig = getRoleConfig(currentRole)

  const { topFragments, roleWeighted } = useMemo(() => {
    const rawCounts: Record<string, number> = {}
    for (const card of identityCards) {
      for (const id of card.selectedFragments) {
        rawCounts[id] = (rawCounts[id] || 0) + 1
      }
    }

    const weighted: Record<string, number> = {}
    for (const card of identityCards) {
      const cardRole = card.ownerRole
      for (const id of card.selectedFragments) {
        const frag = identityFragments.find((f) => f.id === id)
        let weight = 1
        if (cardRole === currentRole) {
          weight *= roleConfig.communityWeight
        }
        if (frag?.roleWeights?.[currentRole]) {
          weight *= frag.roleWeights[currentRole]
        }
        weighted[id] = (weighted[id] || 0) + weight
      }
    }

    const sorted = Object.entries(weighted)
      .map(([id, count]) => {
        const fragment = identityFragments.find((f) => f.id === id)
        return { fragment, count, rawCount: rawCounts[id] || 0 }
      })
      .filter((x) => x.fragment)
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    return { topFragments: sorted, roleWeighted: true }
  }, [identityCards, currentRole, roleConfig])

  const roleBreakdown = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const card of identityCards) {
      const key = card.ownerRole ?? '流动少年'
      counts[key] = (counts[key] || 0) + 1
    }
    return counts
  }, [identityCards])

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-8">
        <Link
          to="/identity"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border-3 border-ink-black font-bold text-ink-black"
          style={{ boxShadow: '3px 3px 0 #1A1A1A' }}
        >
          <ArrowLeft size={18} />
          返回拼图
        </Link>
        <h1 className="handwritten text-3xl md:text-4xl text-ink-black">
          👥 群体共鸣
        </h1>
        <div className="w-[140px]" />
      </div>

      {identityCards.length === 0 ? (
        <motion.div
          className="text-center py-20 bg-white sticker-border"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-6xl mb-4">🤝</div>
          <h3 className="handwritten text-2xl text-ink-black mb-2">还没有身份卡</h3>
          <p className="text-ink-black/60 mb-6">先去生成你的第一张身份卡，然后看看你和多少人有共鸣！</p>
          <Link to="/identity" className="sticker-btn bg-neon-orange text-white inline-flex items-center">
            🧩 去生成身份卡
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative bg-white sticker-border p-6">
            <Tape color="pink" rotate={-4} width={70} className="top-0 left-6" />
            <div className="pt-2">
              <h3 className="handwritten text-2xl text-ink-black mb-2 flex items-center gap-2">
                <Users size={22} />
                最普遍的经历 TOP 10
              </h3>
              <div className="flex items-center gap-3 mb-4 text-xs">
                <p className="text-ink-black/50">
                  共有 {identityCards.length} 位用户参与了拼图
                </p>
                <span className={`px-2 py-0.5 border-2 border-ink-black ${roleConfig.primaryColor}`}>
                  按{roleConfig.role}视角排序
                </span>
              </div>
              <div className="space-y-3">
                {topFragments.map((item, index) => {
                  if (!item.fragment) return null
                  const maxCount = topFragments[0]?.count || 1
                  const percent = Math.round((item.count / maxCount) * 100)
                  return (
                    <motion.div
                      key={item.fragment.id}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="w-8 h-8 flex items-center justify-center font-bold text-sm bg-neon-orange text-white border-2 border-ink-black shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-bold flex items-center gap-1.5">
                            <span>{item.fragment.emoji}</span>
                            {item.fragment.content}
                          </span>
                          <span className="text-xs text-ink-black/50">
                            {item.rawCount} 人{item.rawCount !== item.count && roleWeighted && (
                              <span className="text-alley-green"> · 加权</span>
                            )}
                          </span>
                        </div>
                        <div className="h-3 bg-ink-black/10 border border-ink-black/30">
                          <motion.div
                            className="h-full bg-gradient-to-r from-neon-orange to-neon-pink"
                            initial={{ width: 0 }}
                            animate={{ width: `${percent}%` }}
                            transition={{ delay: 0.3 + index * 0.05, duration: 0.6 }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className={`relative ${roleConfig.primaryBgColor} sticker-border p-6`}>
              <Tape color="teal" rotate={3} width={65} className="top-0 right-6" />
              <div className="pt-2">
                <h3 className="handwritten text-2xl text-ink-black mb-4">
                  💡 你并不孤单
                </h3>
                <div className="space-y-3 text-ink-black/80 text-sm leading-relaxed">
                  {roleConfig.role === '志愿者' ? (
                    <>
                      <p>
                        数据显示，有<b className="text-neon-pink">越来越多的志愿者</b>
                        关注到了这群孩子们的故事。
                      </p>
                      <p>
                        在你记录的碎片里，<b className="text-neon-orange">教育和挑战类</b>的经历最常被选择，
                        说明这些是最触动你的部分。
                      </p>
                      <p>
                        每一次选择和记录，都在<b>让更多人看见这个群体</b>。
                      </p>
                      <p className="handwritten text-lg text-ink-black pt-2">
                        "陪伴"本身，就是一种力量。💚
                      </p>
                    </>
                  ) : roleConfig.role === '本地邻里' ? (
                    <>
                      <p>
                        你熟悉的那些街坊邻里，也在用<b className="text-alley-green">自己的方式</b>
                        记录着这片街区的变迁。
                      </p>
                      <p>
                        数据里有很多关于<b className="text-neon-orange">家庭和友情</b>的选择，
                        说明这片土地最打动人心的，始终是人与人之间的联结。
                      </p>
                      <p>
                        你见证了这里的<b>日升月落、人来人往</b>，
                        你的记忆本身就是最珍贵的历史。
                      </p>
                      <p className="handwritten text-lg text-ink-black pt-2">
                        老街坊，就是活着的地方志。📜
                      </p>
                    </>
                  ) : roleConfig.role === '城市访客' ? (
                    <>
                      <p>
                        每一个到访这里的人，都会被<b className="text-electric-teal">真实的生活气息</b>
                        所打动。
                      </p>
                      <p>
                        在访客视角下，<b className="text-neon-orange">"兴趣"和"友情"</b>类的碎片最受关注，
                        说明大家最想记录的是那些闪闪发光的瞬间。
                      </p>
                      <p>
                        你的每一次拍摄和分享，都在<b>打破城市的刻板印象</b>。
                      </p>
                      <p className="handwritten text-lg text-ink-black pt-2">
                        路过也是一种相遇，镜头即目光。📷
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        数据显示，<b className="text-neon-orange">很多孩子和你一样</b>，
                        转过好几次学、搬过好几次家。
                      </p>
                      <p>
                        有超过 <b className="text-alley-green">70%</b> 的少年选择了
                        "学会了自己照顾自己"这条经历。
                      </p>
                      <p>
                        每一个看似平凡的日常，都是你<b>独特成长轨迹</b>的一部分。
                      </p>
                      <p className="handwritten text-lg text-ink-black pt-2">
                        "流动"不是遗憾，而是你的超能力。✨
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {Object.keys(roleBreakdown).length > 1 && (
              <div className="relative bg-wall-cream sticker-border p-5">
                <Tape color="yellow" rotate={-3} width={60} className="top-0 left-4" />
                <div className="pt-1">
                  <h3 className="handwritten text-xl text-ink-black mb-3">
                    📊 身份分布
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(roleBreakdown).map(([role, count]) => {
                      const cfg = getRoleConfig(role as any)
                      return (
                        <div
                          key={role}
                          className={`px-3 py-1.5 border-2 border-ink-black ${cfg.primaryColor} text-xs font-bold`}
                        >
                          {cfg.emoji} {role} {count}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            <div>
              <h3 className="handwritten text-xl text-ink-black mb-3">
                📇 已生成的身份卡 ({identityCards.length})
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {identityCards.map((card, index) => {
                  const cfg = getRoleConfig(card.ownerRole ?? '流动少年')
                  return (
                    <motion.div
                      key={card.id}
                      className="relative bg-wall-cream sticker-border p-3"
                      style={{ transform: `rotate(${(index % 3 - 1) * 2}deg)` }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ rotate: 0, y: -2 }}
                    >
                      {card.ownerRole && (
                        <div className={`absolute -top-2 -right-2 px-1.5 py-0.5 text-[10px] font-bold border border-ink-black ${cfg.primaryColor}`}
                          style={{ transform: 'rotate(6deg)' }}>
                          {cfg.emoji}
                        </div>
                      )}
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-neon-pink border-2 border-ink-black flex items-center justify-center text-lg">
                          {cfg.avatarSuggestion}
                        </div>
                        <div>
                          <p className="text-xs text-ink-black/50">昵称</p>
                          <p className="handwritten text-sm text-ink-black">{card.nickname}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-0.5">
                        {card.selectedFragments.slice(0, 6).map((id) => {
                          const frag = identityFragments.find((f) => f.id === id)
                          return frag ? (
                            <span key={id} className="text-sm">{frag.emoji}</span>
                          ) : null
                        })}
                      </div>
                      <p className="text-[10px] text-ink-black/40 mt-2">
                        {new Date(card.createdAt).toLocaleDateString('zh-CN')}
                      </p>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  )
}
