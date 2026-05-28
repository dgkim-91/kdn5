import { useState } from 'react'

const menus = [
  { icon: '📊', label: '대시보드' },
  { icon: '📦', label: '주문 관리' },
  { icon: '👥', label: '사용자' },
  { icon: '📈', label: '통계' },
  { icon: '⚙️', label: '설정' },
]

interface Props {
  open: boolean
  dark: boolean
  setDark: (v: boolean) => void
}

export default function Sidebar({ open, dark, setDark }: Props) {
  const [active, setActive] = useState(0)

  return (
    <nav className={`sidebar ${open ? '' : 'closed'}`}>
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">🖥️</span>
        <span className="sidebar-logo-text">AdminPro</span>
      </div>

      <div className="sidebar-nav">
        {menus.map((m, i) => (
          <button
            key={m.label}
            className={`nav-item ${active === i ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span>{m.icon}</span>
            <span>{m.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="dark-toggle">
          <span>{dark ? '🌙 다크 모드' : '☀️ 라이트 모드'}</span>
          <button className="toggle-btn" onClick={() => setDark(!dark)} />
        </div>
      </div>
    </nav>
  )
}
