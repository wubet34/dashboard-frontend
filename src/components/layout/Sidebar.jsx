// src/components/layout/Sidebar.jsx
import { Home, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const Sidebar = ({ collapsed, onToggle }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const isActive = location.pathname === '/'

  return (
    <div className={`h-full bg-bg-card border-r border-border flex flex-col transition-all duration-300 ${
      collapsed ? 'w-[80px]' : 'w-[80px]'
    }`}>
      {/* Logo */}
      <div className="flex items-center justify-center h-16 border-b border-border">
        <div className="w-10 h-10 bg-primary-orange rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">T</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6">
        <button
          onClick={() => navigate('/')}
          className={`w-full flex items-center justify-center py-3 px-4 transition-all duration-200 group relative ${
            isActive 
              ? 'text-primary-orange bg-primary-light' 
              : 'text-text-secondary hover:text-primary-orange hover:bg-primary-light'
          }`}
        >
          <div className="flex flex-col items-center gap-1">
            <Home size={22} />
            <span className="text-xs font-medium">Home</span>
          </div>
          {isActive && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-orange rounded-r-md" />
          )}
        </button>
      </nav>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="p-4 flex items-center justify-center text-text-secondary hover:text-primary-orange hover:bg-primary-light transition-all duration-200 border-t border-border"
      >
        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>
    </div>
  )
}

export default Sidebar