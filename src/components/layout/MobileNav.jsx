// src/components/layout/MobileNav.jsx
import { Home } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const MobileNav = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
  ]

  return (
    <nav className="lg:hidden bg-bg-card border-t border-border">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          
          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 transition-colors ${
                isActive ? 'text-primary-orange' : 'text-text-secondary'
              }`}
            >
              <Icon size={22} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileNav