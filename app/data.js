// Hearth & Ledger — Alvarez household, November 2026. All figures are the household's
// real plan for this month. Income is take-home pay; "actual" is what is spent so far
// (1–27 November). Categories sum to the totals on the Dashboard.
export const household = {
  name: 'Alvarez household',
  month: 'November 2026',
  members: 'Maya & Jordan Alvarez, Sofia (9) and Leo (6)',
  income: 7240,
  incomeSources: [
    { source: 'Maya — teacher salary (take-home)', amount: 4100 },
    { source: 'Jordan — electrician salary (take-home)', amount: 2850 },
    { source: 'Jordan — weekend call-outs', amount: 290 },
  ],
};

export const categories = [
  { name: 'Housing', planned: 1850, actual: 1850, note: 'Rent, 2-bed in Johns Creek' },
  { name: 'Groceries', planned: 720, actual: 612, note: 'Kroger + Publix, weekly shop' },
  { name: 'Transport', planned: 410, actual: 368, note: 'Gas, MARTA, car insurance' },
  { name: 'Utilities', planned: 380, actual: 261, note: 'Electric, water, internet, phone' },
  { name: 'Dining out', planned: 240, actual: 268, note: 'Over by $28 — pizza night x2' },
  { name: 'Entertainment', planned: 180, actual: 142, note: 'Streaming, movies, soccer tickets' },
  { name: 'Health', planned: 320, actual: 295, note: 'Pharmacy, dentist, gym' },
  { name: 'Kids & school', planned: 450, actual: 421, note: 'Lunches, soccer, books, after-school' },
  { name: 'Clothing', planned: 150, actual: 96, note: 'Winter coats for the kids' },
  { name: 'Home & garden', planned: 200, actual: 178, note: 'Repairs, cleaning supplies' },
  { name: 'Savings', planned: 1200, actual: 1200, note: 'Auto-transfer on the 5th' },
];

export const transactions = [
  { date: '2026-11-01', merchant: 'Maplewood Apartments — rent', category: 'Housing', amount: 1850.0 },
  { date: '2026-11-02', merchant: 'Kroger — weekly groceries', category: 'Groceries', amount: 142.18 },
  { date: '2026-11-03', merchant: 'Shell — gas', category: 'Transport', amount: 48.2 },
  { date: '2026-11-04', merchant: 'Chipotle — family dinner', category: 'Dining out', amount: 42.5 },
  { date: '2026-11-05', merchant: 'Alvarez savings — auto transfer', category: 'Savings', amount: 1200.0 },
  { date: '2026-11-06', merchant: 'CVS Pharmacy', category: 'Health', amount: 42.3 },
  { date: '2026-11-07', merchant: 'Publix — weekly groceries', category: 'Groceries', amount: 98.45 },
  { date: '2026-11-08', merchant: 'AMC Theatres — movie night', category: 'Entertainment', amount: 48.5 },
  { date: '2026-11-09', merchant: 'Georgia Power — electric', category: 'Utilities', amount: 118.4 },
  { date: '2026-11-10', merchant: 'School lunch — Sofia & Leo', category: 'Kids & school', amount: 120.0 },
  { date: '2026-11-11', merchant: 'Kroger — weekly groceries', category: 'Groceries', amount: 121.3 },
  { date: '2026-11-12', merchant: 'MARTA — monthly passes', category: 'Transport', amount: 85.0 },
  { date: '2026-11-13', merchant: 'Olive Garden — date night', category: 'Dining out', amount: 61.2 },
  { date: '2026-11-14', merchant: 'Home Depot — faucet repair', category: 'Home & garden', amount: 78.4 },
  { date: '2026-11-15', merchant: 'Xfinity — internet', category: 'Utilities', amount: 79.0 },
  { date: '2026-11-16', merchant: 'Kroger — weekly groceries', category: 'Groceries', amount: 86.2 },
  { date: '2026-11-17', merchant: 'Dentist — Sofia check-up copay', category: 'Health', amount: 85.0 },
  { date: '2026-11-18', merchant: 'City of Johns Creek — water', category: 'Utilities', amount: 64.25 },
  { date: '2026-11-19', merchant: 'Domino’s — pizza night', category: 'Dining out', amount: 38.75 },
  { date: '2026-11-20', merchant: 'State Farm — car insurance', category: 'Transport', amount: 138.0 },
  { date: '2026-11-21', merchant: 'Target — kids winter coats', category: 'Clothing', amount: 56.0 },
  { date: '2026-11-22', merchant: 'Netflix + Spotify', category: 'Entertainment', amount: 15.99 },
  { date: '2026-11-23', merchant: 'Publix — weekly groceries', category: 'Groceries', amount: 104.55 },
  { date: '2026-11-24', merchant: 'Soccer club — Leo fees', category: 'Kids & school', amount: 85.0 },
  { date: '2026-11-25', merchant: 'Shell — gas', category: 'Transport', amount: 52.1 },
  { date: '2026-11-26', merchant: 'Thanksgiving groceries — Publix', category: 'Groceries', amount: 59.32 },
  { date: '2026-11-26', merchant: 'Panera — lunch with family', category: 'Dining out', amount: 29.8 },
  { date: '2026-11-27', merchant: 'LA Fitness — gym', category: 'Health', amount: 48.0 },
  { date: '2026-11-27', merchant: 'Barnes & Noble — school books', category: 'Kids & school', amount: 64.5 },
  { date: '2026-11-27', merchant: 'After-school program — November', category: 'Kids & school', amount: 151.5 },
  { date: '2026-11-25', merchant: 'Shell — gas', category: 'Transport', amount: 44.75 },
  { date: '2026-11-24', merchant: 'Vitamins — CVS', category: 'Health', amount: 19.7 },
  { date: '2026-11-23', merchant: 'Dr. Patel — check-up copay', category: 'Health', amount: 100.0 },
  { date: '2026-11-22', merchant: 'Old Navy — Leo jeans', category: 'Clothing', amount: 40.0 },
  { date: '2026-11-21', merchant: 'Home Depot — cleaning supplies', category: 'Home & garden', amount: 99.6 },
  { date: '2026-11-20', merchant: 'Regal — soccer tickets', category: 'Entertainment', amount: 24.0 },
  { date: '2026-11-19', merchant: 'Pizza Hut — family dinner', category: 'Dining out', amount: 54.6 },
  { date: '2026-11-18', merchant: 'Chick-fil-A — lunch', category: 'Dining out', amount: 41.15 },
  { date: '2026-11-17', merchant: 'Audible — audiobook', category: 'Entertainment', amount: 53.51 },
];

export const bills = [
  { name: 'Rent — Maplewood Apartments', amount: 1850, due: '2026-11-01', status: 'Paid' },
  { name: 'Georgia Power — electric', amount: 118.4, due: '2026-11-12', status: 'Paid' },
  { name: 'Xfinity — internet', amount: 79, due: '2026-11-15', status: 'Paid' },
  { name: 'City water', amount: 64.25, due: '2026-11-18', status: 'Paid' },
  { name: 'State Farm — car insurance', amount: 138, due: '2026-11-20', status: 'Paid' },
  { name: 'T-Mobile — phones (2 lines)', amount: 112, due: '2026-11-28', status: 'Due' },
  { name: 'LA Fitness — gym', amount: 48, due: '2026-12-01', status: 'Due' },
  { name: 'After-school program', amount: 151.5, due: '2026-12-01', status: 'Due' },
  { name: 'Netflix + Spotify', amount: 15.99, due: '2026-12-03', status: 'Due' },
];

export const goals = [
  { name: 'Emergency fund', target: 12000, saved: 8400, note: '6 months of essentials — 70% there' },
  { name: 'Hawaii vacation — June 2027', target: 3500, saved: 1950, note: 'Flights + hotel for 4' },
  { name: 'New car — replace the 2012 Civic', target: 9000, saved: 2300, note: '$200 a month auto-transfer' },
  { name: 'Kitchen renovation', target: 6000, saved: 1450, note: 'New counters and paint' },
];

export const monthlyTrend = [
  { month: 'Jan', spent: 4680 }, { month: 'Feb', spent: 4420 }, { month: 'Mar', spent: 4910 },
  { month: 'Apr', spent: 4755 }, { month: 'May', spent: 4620 }, { month: 'Jun', spent: 4890 },
  { month: 'Jul', spent: 5120 }, { month: 'Aug', spent: 4785 }, { month: 'Sep', spent: 4610 },
  { month: 'Oct', spent: 4835 }, { month: 'Nov', spent: 4491 },
];

export const money = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
