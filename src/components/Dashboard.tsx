import { Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, ArcElement, Tooltip, Legend, Filler,
} from 'chart.js'
import { kpiData, salesData, categoryData, orders, activityLog } from '../data/sampleData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend, Filler)

const lineOptions = {
  responsive: true, maintainAspectRatio: true,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8890cc' } },
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8890cc' } },
  },
}

const doughnutOptions = {
  responsive: true, maintainAspectRatio: true,
  plugins: { legend: { position: 'bottom' as const, labels: { color: '#8890cc', padding: 12, font: { size: 11 } } } },
  cutout: '65%',
}

export default function Dashboard() {
  return (
    <main className="dashboard">
      <h1 className="page-title">📊 대시보드</h1>
      <p className="page-sub">2026년 5월 현황</p>

      {/* KPI 카드 */}
      <div className="kpi-grid">
        {kpiData.map(k => (
          <div className="kpi-card" key={k.title}>
            <div className="kpi-top">
              <div className="kpi-icon" style={{ background: k.color + '22' }}>
                {k.icon === 'TrendingUp' ? '📈' : k.icon === 'Users' ? '👥' : k.icon === 'ShoppingCart' ? '🛒' : '👁️'}
              </div>
              <span className={`kpi-change ${k.change >= 0 ? 'up' : 'down'}`}>
                {k.change >= 0 ? '▲' : '▼'} {Math.abs(k.change)}%
              </span>
            </div>
            <div className="kpi-value">{k.value}</div>
            <div className="kpi-title">{k.title}</div>
          </div>
        ))}
      </div>

      {/* 차트 */}
      <div className="chart-grid">
        <div className="card">
          <div className="card-title">📉 매출 추이 (6개월)</div>
          <Line data={salesData} options={lineOptions} />
        </div>
        <div className="card">
          <div className="card-title">🍩 카테고리 비율</div>
          <Doughnut data={categoryData} options={doughnutOptions} />
        </div>
      </div>

      {/* 주문 테이블 + 활동 로그 */}
      <div className="bottom-grid">
        <div className="card">
          <div className="card-title">📋 최근 주문</div>
          <table>
            <thead>
              <tr>
                <th>주문번호</th><th>고객명</th><th>금액</th><th>상태</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td style={{ color: 'var(--accent)', fontWeight: 600 }}>{o.id}</td>
                  <td>{o.customer}</td>
                  <td style={{ fontWeight: 600 }}>{o.amount}</td>
                  <td><span className={`badge ${o.status}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-title">⏱ 활동 로그</div>
          <div className="activity-list">
            {activityLog.map((a, i) => (
              <div className="activity-item" key={i}>
                <div className={`activity-dot ${a.type}`} />
                <div>
                  <div className="activity-action">{a.action}</div>
                  <div className="activity-detail">{a.detail}</div>
                </div>
                <div className="activity-time">{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
