// src/pages/Dashboard.jsx
import CaseTable from '../components/cases/CaseTable'
import Pagination from '../components/cases/Pagination'

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <CaseTable />
      <Pagination />
    </div>
  )
}

export default Dashboard