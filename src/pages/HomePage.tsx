import { useMemo } from 'react'
import { motion } from 'framer-motion'
import PageWrapper from '@/components/PageWrapper'
import FeatureCard from '@/components/FeatureCard'
import { Camera, Package, PersonStanding, Puzzle } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { getRoleConfig, sortFeaturesByRole } from '@/data/roleConfig'

const baseFeatures = [
  {
    title: '街区扫描仪',
    subtitle: 'STREET SCANNER',
    description: '用手机拍摄城中村的招牌、涂鸦、小广告、方言标语，系统自动生成"街头艺术档案"和故事解读。',
    icon: Camera,
    color: 'bg-neon-orange',
    bgColor: 'bg-neon-orange/15',
    path: '/scanner',
    rotate: -3,
    delay: 0.2,
  },
  {
    title: '搬家打包游戏',
    subtitle: 'PACKING GAME',
    description: '将频繁搬家的经历转化为整理记忆物品的策略游戏，每件物品触发一段家庭往事。',
    icon: Package,
    color: 'bg-electric-teal',
    bgColor: 'bg-electric-teal/15',
    path: '/packing',
    rotate: 2,
    delay: 0.3,
  },
  {
    title: '城市边缘跑酷',
    subtitle: 'ALLEY PARKOUR',
    description: '以真实的城中村巷道为地图，操控角色在屋顶、窄巷、菜市场间穿梭，收集"城市碎片"。',
    icon: PersonStanding,
    color: 'bg-neon-pink',
    bgColor: 'bg-neon-pink/15',
    path: '/parkour',
    rotate: -1,
    delay: 0.4,
  },
  {
    title: '身份拼图',
    subtitle: 'IDENTITY PUZZLE',
    description: '通过选择不同的成长经历碎片，生成个人专属身份卡，发现你我之间的群体共性。',
    icon: Puzzle,
    color: 'bg-alley-green text-white',
    bgColor: 'bg-alley-green/15',
    path: '/identity',
    rotate: 3,
    delay: 0.5,
  },
]

const showcaseItems = [
  { type: '档案', title: '阿明理发店', emoji: '💈', rotate: -4, color: 'bg-neon-orange' },
  { type: '身份卡', title: '阿杰的卡', emoji: '🪪', rotate: 2, color: 'bg-electric-teal' },
  { type: '成就', title: '收集达人', emoji: '🏆', rotate: -2, color: 'bg-neon-pink' },
  { type: '故事', title: '屋顶星空', emoji: '🌟', rotate: 4, color: 'bg-alley-green text-white' },
  { type: '档案', title: '巷口涂鸦', emoji: '🎨', rotate: -3, color: 'bg-wall-cream' },
  { type: '时间线', title: '搬家史', emoji: '📦', rotate: 1, color: 'bg-electric-teal' },
]

const heroBgDecos: Record<string, string[]> = {
  '流动少年': ['🏘️', '🎨', '⚽', '📦'],
  '本地邻里': ['🌳', '🥬', '🧺', '🍵'],
  '城市访客': ['📷', '🧳', '🗺️', '✨'],
  '志愿者': ['💚', '📚', '🤝', '☀️'],
}

export default function HomePage() {
  const currentRole = useAppStore((state) => state.currentRole)
  const roleConfig = getRoleConfig(currentRole)

  const sortedFeatures = useMemo(
    () => sortFeaturesByRole(baseFeatures, currentRole),
    [currentRole],
  )

  const bgDecos = heroBgDecos[currentRole] ?? heroBgDecos['流动少年']

  const titleColors = ['text-neon-orange', 'text-ink-black', 'text-alley-green', 'text-neon-pink']

  return (
    <PageWrapper>
      <section className="relative py-12 md:py-20 mb-16">
        <div className="absolute inset-0 overflow-hidden">
          {bgDecos.map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-5xl md:text-7xl opacity-10"
              style={{
                top: i % 2 === 0 ? `${-5 + i * 8}%` : `${20 + i * 15}%`,
                left: i < 2 ? `${-2 + i * 5}%` : `${45 + (i - 2) * 20}%`,
                right: i >= 3 ? `${0}%` : undefined,
                bottom: i === 3 ? `${5}%` : undefined,
              }}
              animate={{ rotate: [0, (i % 2 === 0 ? 1 : -1) * (5 + i * 2), 0] }}
              transition={{
                repeat: Infinity,
                duration: 15 + i * 4,
                delay: i * 1.5,
                ease: 'easeInOut',
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 text-center">
          <motion.div
            className="inline-block mb-6"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          >
            <span
              className={`inline-block px-5 py-2 ${roleConfig.primaryColor} border-3 border-ink-black font-bold`}
              style={{ boxShadow: '4px 4px 0 #1A1A1A' }}
            >
              {roleConfig.heroBadge}
            </span>
          </motion.div>

          <motion.h1
            className="handwritten text-5xl md:text-7xl lg:text-8xl text-ink-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {roleConfig.heroTitle.map((word, i) => (
              <span
                key={i}
                className={`inline-block ${i % 2 === 1 ? '' : i === 0 ? titleColors[0] : i === 2 ? titleColors[2] : titleColors[3]} ${
                  i < roleConfig.heroTitle.length - 1 ? (i === 1 ? ' mx-2' : ' mr-2') : ''
                }`}
              >
                {word}
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-ink-black/70 max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {roleConfig.heroSubtitle}
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.a
              href="#features"
              className={`sticker-btn ${roleConfig.primaryColor}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🚀 开始探索
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mb-20">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="handwritten text-4xl md:text-5xl text-ink-black mb-3">
            四大主题体验
          </h2>
          <p className="text-ink-black/60">
            选择一个感兴趣的入口，开始属于{roleConfig.role === '流动少年' ? '你的' : '这片街区的'}街头博物馆之旅
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {sortedFeatures.map((feature, index) => (
            <FeatureCard key={feature.path} {...feature} delay={0.15 + index * 0.08} />
          ))}
        </div>
      </section>

      <section className="mb-16">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="handwritten text-4xl md:text-5xl text-ink-black mb-3">
            创作展示墙
          </h2>
          <p className="text-ink-black/60">
            {roleConfig.role === '志愿者'
              ? '看看大家记录下了哪些温暖的故事'
              : roleConfig.role === '本地邻里'
                ? '看看街坊邻居们都留下了什么回忆'
                : roleConfig.role === '城市访客'
                  ? '看看别人镜头下的城中村是什么样子'
                  : '看看其他少年们在这里留下了什么'}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={index}
              className={`relative ${item.color} sticker-border p-4 text-center cursor-pointer group`}
              style={{ transform: `rotate(${item.rotate}deg)` }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              whileHover={{
                rotate: 0,
                scale: 1.05,
                zIndex: 10,
                boxShadow: '6px 6px 0 #1A1A1A',
              }}
            >
              <motion.div
                className="text-4xl md:text-5xl mb-2"
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 2 + index * 0.3 }}
              >
                {item.emoji}
              </motion.div>
              <p className="text-xs font-bold text-ink-black/60 mb-1">{item.type}</p>
              <p className="handwritten text-lg text-ink-black">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <motion.div
          className={`relative ${roleConfig.primaryBgColor} sticker-border p-8 md:p-12 text-center overflow-hidden`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring' }}
        >
          <motion.div
            className="absolute top-4 left-4 text-5xl opacity-30"
            animate={{ rotate: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 8 }}
          >
            💫
          </motion.div>
          <motion.div
            className="absolute bottom-4 right-4 text-5xl opacity-30"
            animate={{ rotate: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 10, delay: 1 }}
          >
            🌟
          </motion.div>

          <h3 className="handwritten text-3xl md:text-5xl text-ink-black mb-4">
            {roleConfig.role === '志愿者'
              ? '每一个故事，都值得被记录'
              : roleConfig.role === '本地邻里'
                ? '你的日常，就是最珍贵的历史'
                : roleConfig.role === '城市访客'
                  ? '每一次探索，都是新的发现'
                  : '你的故事，值得被看见'}
          </h3>
          <p className="text-ink-black/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {roleConfig.role === '志愿者'
              ? <>在这里，你可以记录下孩子们的笑容、街坊的热情、每一个让你感动的瞬间。<br />这些故事，将成为连接更多人的桥梁。</>
              : roleConfig.role === '本地邻里'
                ? <>在这里生活了几十年的你，见证了太多变迁。<br />每一个熟悉的角落、每一位老邻居，都是这个社区最鲜活的注脚。</>
                : roleConfig.role === '城市访客'
                  ? <>每拐进一条新的巷子，就像打开一本全新的故事书。<br />用你的镜头和文字，记录下属于城中村的独特温度。</>
                  : <>在城中村长大，不是一种标签，而是一份独一无二的经历。<br />你的每一段记忆，都是这座城市最生动的注脚。</>}
          </p>
        </motion.div>
      </section>
    </PageWrapper>
  )
}
