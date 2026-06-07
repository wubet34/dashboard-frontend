// src/components/cases/CaseRow.jsx
const CaseRow = ({ caseNumber = '' }) => {
  return (
    <div className="flex items-center h-12 px-4 border border-border rounded-[10px] mb-3 hover:bg-primary-light hover:border-primary-orange transition-all duration-200 cursor-pointer">
      <div className="flex-1 flex items-center gap-4">
        {caseNumber && (
          <span className="text-sm font-medium text-text-secondary">#{caseNumber}</span>
        )}
      </div>
    </div>
  )
}

export default CaseRow