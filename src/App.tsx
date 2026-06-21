import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import RoleSelector from './components/RoleSelector'
import HomePage from './pages/HomePage'
import ScannerPage from './pages/ScannerPage'
import ArchivePage from './pages/ArchivePage'
import PackingPage from './pages/PackingPage'
import TimelinePage from './pages/TimelinePage'
import ParkourPage from './pages/ParkourPage'
import StoriesPage from './pages/StoriesPage'
import IdentityPage from './pages/IdentityPage'
import CommunityPage from './pages/CommunityPage'
import { useAppStore } from './store/useAppStore'

function App() {
  const hasSelectedRole = useAppStore((state) => state.hasSelectedRole)
  const currentRole = useAppStore((state) => state.currentRole)
  const [showInitialSelector, setShowInitialSelector] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const prevRoleRef = useState(currentRole)

  useEffect(() => {
    if (!hasSelectedRole) {
      const t = setTimeout(() => setShowInitialSelector(true), 300)
      return () => clearTimeout(t)
    }
  }, [hasSelectedRole])

  useEffect(() => {
    if (prevRoleRef[0] !== currentRole) {
      prevRoleRef[0] = currentRole
      setRefreshKey((k) => k + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentRole, prevRoleRef])

  return (
    <div className="min-h-screen paper-texture" key={refreshKey}>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/scanner" element={<ScannerPage />} />
          <Route path="/scanner/archive" element={<ArchivePage />} />
          <Route path="/packing" element={<PackingPage />} />
          <Route path="/packing/timeline" element={<TimelinePage />} />
          <Route path="/parkour" element={<ParkourPage />} />
          <Route path="/parkour/stories" element={<StoriesPage />} />
          <Route path="/identity" element={<IdentityPage />} />
          <Route path="/identity/community" element={<CommunityPage />} />
        </Routes>
      </AnimatePresence>

      <RoleSelector
        isOpen={showInitialSelector}
        onClose={() => setShowInitialSelector(false)}
        allowSkip
      />
    </div>
  )
}

export default App
