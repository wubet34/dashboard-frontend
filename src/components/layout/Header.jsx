// src/components/layout/Header.jsx
import { useState } from 'react'
import { Menu, ChevronDown, Plus, Search } from 'lucide-react'
import SearchBar from '../ui/SearchBar'

const Header = ({ onMenuClick }) => {
  const [searchQuery, setSearchQuery] = useState('')

  const navItems = [
    { label: 'Cases', hasDropdown: true },
    { label: 'PM', hasDropdown: true },
    { label: 'Reports', hasDropdown: true },
    { label: 'Cases', hasDropdown: true },
  ]

  return (
    <header className="bg-bg-card border-b border-border">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 lg:px-6">
        {/* Left - Mobile Menu & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-bg-main transition-colors"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-xl font-semibold text-text-primary hidden lg:block">
            Recent Cases
          </h1>
        </div>

        {/* Center - Search (Desktop) */}
        <div className="hidden lg:flex flex-1 max-w-md mx-8">
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search cases..."
          />
        </div>

        {/* Right - User Profile */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-bg-main transition-colors">
            <div className="w-8 h-8 rounded-full bg-primary-orange flex items-center justify-center">
              <span className="text-white text-sm font-semibold">JD</span>
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-text-primary">John Doe</p>
              <p className="text-xs text-text-secondary">Administrator</p>
            </div>
            <ChevronDown size={16} className="hidden md:block text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-3 lg:hidden">
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search cases..."
        />
      </div>

      {/* Navigation Bar */}
      <nav className="border-t border-border">
        <div className="flex items-center px-4 lg:px-6 overflow-x-auto scrollbar-hide">
          {navItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center gap-1 px-4 py-3 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-main transition-colors whitespace-nowrap"
            >
              {item.label}
              {item.hasDropdown && <ChevronDown size={16} />}
            </button>
          ))}
          
          <div className="ml-auto py-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-orange text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors whitespace-nowrap">
              <Plus size={16} />
              <span>Add Case</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header