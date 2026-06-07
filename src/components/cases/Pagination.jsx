// src/components/cases/Pagination.jsx
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Dropdown from '../ui/Dropdown'

const Pagination = () => {
  const [casesPerPage, setCasesPerPage] = useState('10')
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 3

  const casesOptions = [
    { label: '5 cases', value: '5' },
    { label: '10 cases', value: '10' },
    { label: '20 cases', value: '20' },
    { label: '50 cases', value: '50' },
  ]

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
      {/* Left - Cases per page */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-text-secondary whitespace-nowrap">No. of Cases</span>
        <Dropdown
          options={casesOptions}
          value={casesPerPage}
          onChange={setCasesPerPage}
          className="w-32"
        />
      </div>

      {/* Right - Page Navigation */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-border hover:bg-bg-main disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft size={16} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
              currentPage === page
                ? 'bg-primary-orange text-white'
                : 'border border-border hover:bg-bg-main text-text-primary'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-border hover:bg-bg-main disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default Pagination