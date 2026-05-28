interface Props {
  onMenuClick: () => void
}

export default function Header({ onMenuClick }: Props) {
  return (
    <header className="header">
      <button className="menu-btn" onClick={onMenuClick}>☰</button>
      <div className="search-bar">
        <span>🔍</span>
        <input placeholder="검색..." />
      </div>
      <div className="header-right">
        <button className="notif-btn">
          🔔<span className="notif-dot" />
        </button>
        <div className="profile">
          <div className="avatar">김</div>
          <span className="profile-name">김덕건</span>
        </div>
      </div>
    </header>
  )
}
