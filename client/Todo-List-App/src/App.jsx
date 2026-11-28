import { Routes, Route, Navigate } from 'react-router'
import Layout from './pages/Layout'
import Lists from './pages/Lists'
import Entries from './pages/Entries'

import './App.css'

function App() {

  return (

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Lists />}></Route>
          <Route path=":owner" element={<Entries />}></Route>
        </Route>
      </Routes>

  )
}

export default App
