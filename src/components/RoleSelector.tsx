import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Sparkles } from 'lucide-react'
import { roleList, getRoleConfig, roleConfigs } from '@/data/roleConfig'
import { useAppStore } from '@/store/useAppStore'
import type { UserRole } from '@/types'

interface RoleSelectorProps {
  isOpen: boolean
  onClose?: () => void
  allowSkip?: boolean
  isSwitch?: boolean
}

export default function RoleSelector({
  isOpen,
  onClose,
  allowSkip = false,
  isSwitch = false,
}: RoleSelectorProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const currentRole = useAppStore((state) => state.currentRole)
  const setCurrentRole = useAppStore((state) => state.setCurrentRole)

  const handleConfirm = () => {
    if (!selectedRole) return
    setCurrentRole(selectedRole, true)
    onClose?.()
  }

  const handleSkip = () => {
    setCurrentRole('流动少年', false)
    onClose?.()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-ink-black/70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={allowSkip && !isSwitch ? handleSkip : undefined}
        >
          <motion.div
            className="relative w-full max-w-2xl"
            initial={{ scale: 0.85, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 30 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-wall-cream sticker-border p-6 md:p-8 max-h-[90vh] overflow-y-auto">
              {allowSkip && !isSwitch && (
                <motion.button
                  className="absolute top-4 right-4 p-2 bg-white border-2 border-ink-black z-10"
                  style={{ boxShadow: '2px 2px 0 #1A1A1A' }}
                  onClick={handleSkip}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={18} />
                </motion.button>
              )}

              {isSwitch && onClose && (
                <motion.button
                  className="absolute top-4 right-4 p-2 bg-white border-2 border-ink-black z-10"
                  style={{ boxShadow: '2px 2px 0 #1A1A1A' }}
                  onClick={onClose}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={18} />
                </motion.button>
              )}

              <motion.div
                className="text-center mb-6 md:mb-8"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <motion.div
                  className="inline-block mb-3"
                  animate={{ rotate: [0, -4, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                >
                  <span className="text-5xl">🎭</span>
                </motion.div>
                <h2 className="handwritten text-3xl md:text-5xl text-ink-black mb-2">
                  {isSwitch ? '切换身份视角' : '请选择你的身份'}
                </h2>
                <p className="text-ink-black/60 text-sm md:text-base max-w-md mx-auto">
                  {isSwitch
                    ? '不同身份将看到不同的内容视角。已生成的档案和身份卡归属不变。'
                    : '选择一个最贴近你的身份，我们将为你推荐更贴合的内容视角。'}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {roleList.map((role, index) => {
                  const config = roleConfigs[role]
                  const isSelected = selectedRole === role
                  const isCurrent = currentRole === role && isSwitch
                  return (
                    <motion.button
                      key={role}
                      className={`relative p-4 md:p-5 border-3 border-ink-black text-left transition-all ${
                        isSelected ? config.primaryColor : 'bg-white hover:bg-wall-cream'
                      }`}
                      style={{
                        boxShadow: isSelected
                          ? '6px 6px 0 #1A1A1A'
                          : '3px 3px 0 #1A1A1A',
                        transform: `rotate(${(index % 2 === 0 ? -1 : 1) * (index % 3 - 1)}deg)`,
                      }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + index * 0.08 }}
                      onClick={() => setSelectedRole(role)}
                      whileHover={{
                        y: isSelected ? 0 : -3,
                        rotate: 0,
                        scale: 1.02,
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {isSelected && (
                        <motion.div
                          className="absolute -top-3 -right-3 w-8 h-8 bg-alley-green border-3 border-ink-black rounded-full flex items-center justify-center text-white z-10"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                        >
                          <Check size={16} />
                        </motion.div>
                      )}
                      {isCurrent && (
                        <div className="absolute -top-2 -left-2 px-2 py-0.5 bg-electric-teal text-white text-xs font-bold border-2 border-ink-black"
                          style={{ transform: 'rotate(-5deg)' }}>
                          当前
                        </div>
                      )}

                      <div className="flex items-start gap-3">
                        <div className="text-3xl md:text-4xl shrink-0">{config.emoji}</div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`handwritten text-xl md:text-2xl mb-1 ${
                            isSelected && (role === '本地邻里') ? 'text-white' : 'text-ink-black'
                          }`}>
                            {role}
                          </h3>
                          <p className={`text-xs md:text-sm leading-relaxed ${
                            isSelected
                              ? role === '本地邻里'
                                ? 'text-white/85'
                                : 'text-ink-black/75'
                              : 'text-ink-black/60'
                          }`}>
                            {config.description}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  )
                })}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                {allowSkip && !isSwitch && (
                  <motion.button
                    className="w-full sm:w-auto px-5 py-2.5 bg-white border-3 border-ink-black font-bold text-ink-black text-sm"
                    style={{ boxShadow: '3px 3px 0 #1A1A1A' }}
                    onClick={handleSkip}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    暂不选择
                  </motion.button>
                )}
                <motion.button
                  className={`w-full sm:flex-1 sm:max-w-xs inline-flex items-center justify-center gap-2 px-6 py-3 font-bold border-3 border-ink-black ${
                    selectedRole
                      ? `${getRoleConfig(selectedRole).primaryColor} sticker-btn`
                      : 'bg-ink-black/20 text-ink-black/40 cursor-not-allowed'
                  }`}
                  style={{
                    boxShadow: selectedRole ? '4px 4px 0 #1A1A1A' : 'none',
                  }}
                  onClick={handleConfirm}
                  disabled={!selectedRole}
                  whileHover={selectedRole ? { scale: 1.03 } : {}}
                  whileTap={selectedRole ? { scale: 0.97 } : {}}
                >
                  <Sparkles size={18} />
                  {isSwitch ? '确认切换' : '开始体验'}
                </motion.button>
              </div>

              <motion.p
                className="mt-5 text-center text-xs text-ink-black/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                身份随时可在设置中修改 · 不影响已创建的历史数据
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
