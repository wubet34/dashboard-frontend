// src/components/ui/Dropdown.jsx
import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

const Dropdown = ({ 
  options = [], 
  value, 
  onChange, 
  placeholder = 'Select',
  className = '' 
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectedOption = options.find(opt => opt.value === value)

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-bg-card border border-border rounded-lg text-sm text-text-primary hover:border-primary-orange focus:outline-none focus:ring-1 focus:ring-primary-orange transition-all"
      >
        <span>{selectedOption?.label || placeholder}</span>
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-bg-card border border-border rounded-lg shadow-lg">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange?.(option.value)
                setIsOpen(false)
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-primary-light transition-colors first:rounded-t-lg last:rounded-b-lg ${
                option.value === value ? 'text-primary-orange bg-primary-light' : 'text-text-primary'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dropdown