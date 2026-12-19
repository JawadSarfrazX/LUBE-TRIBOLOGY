// Sample data only. Replace with API calls in a dashboardService.
export const kpis = { totalShipments: 7200, totalDistance: '170.2K', delivered: 5870, pending: 910, delayed: 420 }
export const performance = [
  { m: 'Jan', v: 22 }, { m: 'Feb', v: 30 }, { m: 'Mar', v: 26 }, { m: 'Apr', v: 41 }, { m: 'May', v: 52 }, { m: 'Jun', v: 63 }, { m: 'Jul', v: 78 }
]
export const destinations = [{ country: 'UAE', flag: '🇦🇪', pct: 46 }, { country: 'China', flag: '🇨🇳', pct: 38 }, { country: 'Germany', flag: '🇩🇪', pct: 27 }, { country: 'UK', flag: '🇬🇧', pct: 19 }]
export const loadPlan = [
  { id: 1, name: 'Scania R Series', route: 'Dubai → Karachi', load: 82, status: 'Available' },
  { id: 2, name: 'Scania S Series', route: 'Shanghai → Rotterdam', load: 64, status: 'Available' },
  { id: 3, name: 'Volvo FH', route: 'Hamburg → Warsaw', load: 91, status: 'Loading' }
]
export const vehicle = { id: 'TRK-4471', driver: 'Isaac Fox', status: 'In transit', eta: '4h 12m', progress: 68, speed: 86, capacity: '20,000 kg', fuel: 6.4, parts: [84, 91, 77, 95, 62] }
export const revenue = { total: '$460,820.00', growth: 17.48, commission: '$38,410.00', bars: [30, 45, 38, 60, 52, 75, 90] }
