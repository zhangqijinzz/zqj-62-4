import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  StreetArchive,
  MovingRecord,
  CityStory,
  IdentityCard,
  UserProfile,
  PackedItem,
  UserRole,
} from '@/types'
import { cityStories as initialCityStories } from '@/data/cityStories'

const DEFAULT_ROLE: UserRole = '流动少年'

interface AppState {
  profile: UserProfile
  currentRole: UserRole
  hasSelectedRole: boolean
  archives: StreetArchive[]
  movingRecords: MovingRecord[]
  currentPackingItems: PackedItem[]
  cityStories: CityStory[]
  identityCards: IdentityCard[]
  setProfile: (profile: UserProfile) => void
  setCurrentRole: (role: UserRole, markSelected?: boolean) => void
  addArchive: (archive: StreetArchive) => void
  removeArchive: (id: string) => void
  addMovingRecord: (record: MovingRecord) => void
  setCurrentPackingItems: (items: PackedItem[]) => void
  unlockStory: (storyId: string) => void
  addIdentityCard: (card: IdentityCard) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      profile: {
        nickname: '流动少年',
        avatar: '🧑',
        role: DEFAULT_ROLE,
      },
      currentRole: DEFAULT_ROLE,
      hasSelectedRole: false,
      archives: [],
      movingRecords: [],
      currentPackingItems: [],
      cityStories: initialCityStories,
      identityCards: [],
      setProfile: (profile) => set({ profile }),
      setCurrentRole: (role, markSelected = true) =>
        set((state) => ({
          currentRole: role,
          hasSelectedRole: markSelected ? true : state.hasSelectedRole,
          profile: { ...state.profile, role },
        })),
      addArchive: (archive) =>
        set((state) => ({
          archives: [
            { ...archive, ownerRole: archive.ownerRole ?? state.currentRole },
            ...state.archives,
          ],
        })),
      removeArchive: (id) =>
        set((state) => ({ archives: state.archives.filter((a) => a.id !== id) })),
      addMovingRecord: (record) =>
        set((state) => ({ movingRecords: [record, ...state.movingRecords] })),
      setCurrentPackingItems: (items) => set({ currentPackingItems: items }),
      unlockStory: (storyId) =>
        set((state) => ({
          cityStories: state.cityStories.map((s) =>
            s.id === storyId ? { ...s, unlocked: true } : s,
          ),
        })),
      addIdentityCard: (card) =>
        set((state) => ({
          identityCards: [
            { ...card, ownerRole: card.ownerRole ?? state.currentRole },
            ...state.identityCards,
          ],
        })),
    }),
    {
      name: 'street-museum-storage',
      partialize: (state) => ({
        profile: state.profile,
        currentRole: state.currentRole,
        hasSelectedRole: state.hasSelectedRole,
        archives: state.archives,
        movingRecords: state.movingRecords,
        currentPackingItems: state.currentPackingItems,
        cityStories: state.cityStories,
        identityCards: state.identityCards,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return
        if (!state.currentRole) {
          state.currentRole = DEFAULT_ROLE
        }
        if (!state.profile.role) {
          state.profile.role = state.currentRole
        }
        if (typeof state.hasSelectedRole !== 'boolean') {
          state.hasSelectedRole = false
        }
      },
    },
  ),
)
