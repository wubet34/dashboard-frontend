// src/components/cases/CaseTable.jsx
import { useState } from 'react'
import CaseRow from './CaseRow'
import Dropdown from '../ui/Dropdown'
import { Filter } from 'lucide-react'

const CaseTable = () => {
  const [filterValue, setFilterValue] = useState('all')
  const cases = Array.from({ length: 5 }, (_, i) => i + 1)

  const filterOptions = [
    { label: 'All Cases', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Pending', value: 'pending' },
    { label: 'Closed', value: 'closed' },
  ]

  return (
    <div className="bg-bg-card rounded-xl shadow-sm border border-border">
      {/* Card Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-text-primary">Recent Cases</h2>
        
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-text-secondary" />
          <Dropdown
            options={filterOptions}
            value={filterValue}
            onChange={setFilterValue}
            placeholder="Filter"
            className="w-40"
          />
        </div>
      </div>

      {/* Case List */}
      <div className="p-6">
        {cases.map((caseNum) => (
          <CaseRow key={caseNum} />
        ))}
      </div>
    </div>
  )
}

export default CaseTable