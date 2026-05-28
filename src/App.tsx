import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import './App.css'

export default function App() {
  const [dark, setDark] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className={dark ? 'app dark' : 'app light'}>
      <Sidebar open={sidebarOpen} dark={dark} setDark={setDark} />
      <div className={`main-area ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <Header onMenuClick={() => setSidebarOpen(o => !o)} />
        <Dashboard />
      </div>
    </div>
  )
}
