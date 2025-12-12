import { useState } from 'react'
import './App.css'
import BasicTable from './components/BasicTable'
import SortingTable from './components/SortingTable'
import FilteringTable from './components/FilteringTable'
import PaginationTable from './components/PaginationTable'
import RowSelection from './components/RowSelection'
import ColumnOrder from './components/ColumnOrder'
import ColumnHiding from './components/ColumnHiding'
import StickyTable from './components/StickyTable'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      {/* <RowSelection/> */}
      {/* <ColumnOrder/> */}
      {/* <ColumnHiding/> */}
      <StickyTable/>
    </div>
      {/* <BasicTable/> */}
      {/* <SortingTable/> */}

      {/* <FilteringTable/> */}
      {/* <PaginationTable/> */}

    </>
  )
}

export default App
