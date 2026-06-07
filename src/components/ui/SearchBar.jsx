// src/components/ui/SearchBar.jsx
import { Search, X } from 'lucide-react'

const SearchBar = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div className="relative">
      <Search 
        size={16} 
        className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" 
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-10 py-2 bg-bg-main border border-border rounded-lg text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}

export default SearchBar