export interface UiShellNavLink {
  path: string;
  label: string;
}

export interface UiShellKpi {
  label: string;
  value: string;
  trend: string;
}

export type UiShellStockStatus = 'In stock' | 'Low stock' | 'Out of stock';

export interface UiShellFruit {
  slug: string;
  name: string;
  category: string;
  quantityKg: number;
  supplier: string;
  lastDelivery: string;
  status: UiShellStockStatus;
}

export type UiShellTone = 'primary' | 'success' | 'danger' | 'warning' | 'muted';

export interface UiShellTonedKpi extends UiShellKpi {
  valueTone: UiShellTone;
  trendTone: UiShellTone;
}

export interface UiShellLowStockItem {
  name: string;
  sku: string;
  units: number;
  minimum: number;
}

export type UiShellDeliveryStatus = 'On route' | 'Loading' | 'Delivered';

export interface UiShellDelivery {
  id: string;
  supplier: string;
  items: number;
  eta: string;
  status: UiShellDeliveryStatus;
}

export interface UiShellTrendSeries {
  label: string;
  /** Suffix of the `--df-color-<tone>-main-default-background` token used to draw the series */
  tone: 'warning' | 'success' | 'tip';
  values: number[];
}

export const uiShellNavLinks: UiShellNavLink[] = [
  { path: 'inventory', label: 'Inventory' },
  { path: 'orders', label: 'Orders' },
  { path: 'suppliers', label: 'Suppliers' },
  { path: 'deliveries', label: 'Deliveries' },
  { path: 'reports', label: 'Reports' },
  { path: 'administration', label: 'Administration' }
];

export const dashboardKpis: UiShellTonedKpi[] = [
  { label: 'Total SKUs', value: '4,821', trend: '↑ +12 this week', valueTone: 'primary', trendTone: 'success' },
  { label: 'Low Stock Alerts', value: '23', trend: '↓ 7 critical', valueTone: 'danger', trendTone: 'danger' },
  { label: 'Active Deliveries', value: '8', trend: '↑ 3 arriving today', valueTone: 'success', trendTone: 'success' },
  { label: 'Supplier Orders', value: '142', trend: '· pending approval', valueTone: 'warning', trendTone: 'muted' }
];

export const lowStockAlertCount = 23;

export const lowStockItems: UiShellLowStockItem[] = [
  { name: 'Apples', sku: 'FRU-0021', units: 12, minimum: 50 },
  { name: 'Whole Milk 2L', sku: 'DAI-0104', units: 8, minimum: 40 },
  { name: 'Sourdough Loaf', sku: 'BAK-0033', units: 5, minimum: 30 },
  { name: 'Orange Juice 1L', sku: 'BEV-0201', units: 15, minimum: 60 }
];

export const activeDeliveries: UiShellDelivery[] = [
  { id: '#4821', supplier: 'Fresh Foods Ltd.', items: 142, eta: '14:30', status: 'On route' },
  { id: '#4822', supplier: 'Valley Dairy Co.', items: 89, eta: '15:00', status: 'Loading' },
  { id: '#4819', supplier: 'Artisan Bakers', items: 34, eta: '10:00', status: 'Delivered' }
];

export const operationalKpisPeriod = 'August 2026';

export const operationalKpis: UiShellKpi[] = [
  { label: 'Units Sold Today', value: '8,421', trend: '↑ +6.2% vs yesterday' },
  { label: 'Revenue (Today)', value: '£24,830', trend: '↑ +4.1% vs yesterday' },
  { label: 'Avg. Basket Size', value: '£28.40', trend: '↑ +1.3% vs yesterday' },
  { label: 'Stock Accuracy', value: '98.4%', trend: '↑ +0.2% vs yesterday' }
];

export const inventoryKpis: UiShellTonedKpi[] = [
  { label: 'Fruits', value: '435', trend: '↑ +12 this week', valueTone: 'primary', trendTone: 'success' },
  { label: 'Vegetables', value: '389', trend: '↓ -5 this week', valueTone: 'primary', trendTone: 'danger' },
  { label: 'Grains', value: '512', trend: '↑ +20 this week', valueTone: 'primary', trendTone: 'success' },
  { label: 'Dairy', value: '278', trend: '↑ +7 this week', valueTone: 'primary', trendTone: 'success' }
];

export const stockTrendPeriod = 'Mon 7 – Sun 13 Aug';

export const stockTrendDays = ['Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11', 'Sat 12', 'Sun 13'];

export const stockTrend: UiShellTrendSeries[] = [
  { label: 'Bananas', tone: 'warning', values: [280, 195, 142, 98, 54, 28, 12] },
  { label: 'Cherries', tone: 'success', values: [310, 290, 265, 250, 240, 238, 234] },
  { label: 'Apples', tone: 'tip', values: [95, 80, 62, 45, 28, 12, 8] }
];

/** Units remaining under which a product must be restocked */
export const stockTrendThreshold = 50;

export const fruits: UiShellFruit[] = [
  {
    slug: 'apples',
    name: 'Apples',
    category: 'Pome',
    quantityKg: 20,
    supplier: 'Green Valley Farms',
    lastDelivery: '2026-12-18',
    status: 'Low stock'
  },
  {
    slug: 'apricots',
    name: 'Apricots',
    category: 'Stone',
    quantityKg: 0,
    supplier: 'Sunny Orchards',
    lastDelivery: '2026-12-02',
    status: 'Out of stock'
  },
  {
    slug: 'avocados',
    name: 'Avocados',
    category: 'Tropical',
    quantityKg: 12,
    supplier: 'Fresh Fields Co.',
    lastDelivery: '2026-12-17',
    status: 'Low stock'
  },
  {
    slug: 'bananas',
    name: 'Bananas',
    category: 'Tropical',
    quantityKg: 35,
    supplier: 'Fresh Fields Co.',
    lastDelivery: '2026-12-19',
    status: 'Low stock'
  },
  {
    slug: 'blueberries',
    name: 'Blueberries',
    category: 'Berry',
    quantityKg: 64,
    supplier: 'Green Valley Farms',
    lastDelivery: '2026-12-20',
    status: 'In stock'
  },
  {
    slug: 'cherries',
    name: 'Cherries',
    category: 'Stone',
    quantityKg: 48,
    supplier: 'Sunny Orchards',
    lastDelivery: '2026-12-16',
    status: 'In stock'
  },
  {
    slug: 'grapes',
    name: 'Grapes',
    category: 'Berry',
    quantityKg: 92,
    supplier: 'Green Valley Farms',
    lastDelivery: '2026-12-19',
    status: 'In stock'
  },
  {
    slug: 'kiwis',
    name: 'Kiwis',
    category: 'Berry',
    quantityKg: 57,
    supplier: 'Fresh Fields Co.',
    lastDelivery: '2026-12-15',
    status: 'In stock'
  },
  {
    slug: 'lemons',
    name: 'Lemons',
    category: 'Citrus',
    quantityKg: 110,
    supplier: 'Sunny Orchards',
    lastDelivery: '2026-12-18',
    status: 'In stock'
  },
  {
    slug: 'mangoes',
    name: 'Mangoes',
    category: 'Tropical',
    quantityKg: 0,
    supplier: 'Fresh Fields Co.',
    lastDelivery: '2026-12-01',
    status: 'Out of stock'
  },
  {
    slug: 'oranges',
    name: 'Oranges',
    category: 'Citrus',
    quantityKg: 140,
    supplier: 'Sunny Orchards',
    lastDelivery: '2026-12-20',
    status: 'In stock'
  },
  {
    slug: 'strawberries',
    name: 'Strawberries',
    category: 'Berry',
    quantityKg: 8,
    supplier: 'Green Valley Farms',
    lastDelivery: '2026-12-14',
    status: 'Low stock'
  }
];

export const fruitsPageSize = 6;

/** Stock level under which a fruit is considered low on stock */
export const restockThresholdKg = 40;
