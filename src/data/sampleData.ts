export const kpiData = [
  { title: '총 매출', value: '₩48,250,000', change: +12.5, icon: 'TrendingUp', color: '#6478ff' },
  { title: '신규 사용자', value: '1,284명', change: +8.2, icon: 'Users', color: '#00c8b4' },
  { title: '주문 수', value: '3,920건', change: -3.1, icon: 'ShoppingCart', color: '#f59e0b' },
  { title: '방문자', value: '24,610명', change: +5.7, icon: 'Eye', color: '#ec4899' },
];

export const salesData = {
  labels: ['12월', '1월', '2월', '3월', '4월', '5월'],
  datasets: [
    {
      label: '매출 (만원)',
      data: [3200, 2800, 3600, 4100, 3900, 4825],
      borderColor: '#6478ff',
      backgroundColor: 'rgba(100,120,255,0.1)',
      tension: 0.4,
      fill: true,
    },
  ],
};

export const categoryData = {
  labels: ['전자제품', '의류', '식품', '가구', '기타'],
  datasets: [
    {
      data: [35, 25, 20, 12, 8],
      backgroundColor: ['#6478ff', '#00c8b4', '#f59e0b', '#ec4899', '#8b5cf6'],
      borderWidth: 0,
    },
  ],
};

export const orders = [
  { id: 'ORD-001', customer: '김민준', amount: '₩128,000', status: '완료' },
  { id: 'ORD-002', customer: '이서연', amount: '₩56,500', status: '처리중' },
  { id: 'ORD-003', customer: '박도현', amount: '₩230,000', status: '완료' },
  { id: 'ORD-004', customer: '최지우', amount: '₩89,000', status: '취소' },
  { id: 'ORD-005', customer: '정하은', amount: '₩175,000', status: '처리중' },
  { id: 'ORD-006', customer: '강시우', amount: '₩44,000', status: '완료' },
];

export const activityLog = [
  { time: '10분 전', action: '새 주문 접수', detail: 'ORD-007 · 김민서', type: 'order' },
  { time: '32분 전', action: '신규 회원 가입', detail: 'user@example.com', type: 'user' },
  { time: '1시간 전', action: '결제 완료', detail: 'ORD-006 · ₩44,000', type: 'payment' },
  { time: '2시간 전', action: '주문 취소', detail: 'ORD-004 · 최지우', type: 'cancel' },
  { time: '3시간 전', action: '상품 재고 부족', detail: '무선 이어폰 (5개 남음)', type: 'alert' },
];
