import { money } from './data.js';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const pct = (a, b) => Math.min(100, Math.round((a / b) * 100));
const colors = ['#1f6b4a', '#2b6cb0', '#b7791f', '#7c4dff', '#c05621', '#38a169', '#d53f8c', '#319795', '#718096', '#9c4221', '#2c7a7b'];

export function dashboard(s) {
  const spent = s.categories.filter((c) => c.name !== 'Savings').reduce((t, c) => t + c.actual, 0);
  const saved = s.categories.find((c) => c.name === 'Savings').actual;
  const remaining = s.household.income - spent - saved;
  const bars = s.categories.filter((c) => c.name !== 'Savings').map((c) => {
    const p = pct(c.actual, c.planned); const cls = c.actual > c.planned ? 'over' : p > 85 ? 'warn' : '';
    return `<div class="row"><div><strong>${esc(c.name)}</strong><div class="mut">${esc(c.note)}</div></div><div style="min-width:180px;text-align:right"><div>${money(c.actual)} of ${money(c.planned)}</div><div class="bar ${cls}"><i style="width:${p}%"></i></div><div class="mut">${p}% · ${money(c.planned - c.actual)} left</div></div></div>`;
  }).join('');
  const total = spent; let acc = 0;
  const donut = s.categories.filter((c) => c.name !== 'Savings').map((c, i) => {
    const frac = c.actual / total; const start = acc / total * 360; acc += c.actual; const end = acc / total * 360;
    const large = end - start > 180 ? 1 : 0; const r = 70; const cx = 90, cy = 90;
    const x1 = cx + r * Math.cos((start - 90) * Math.PI / 180); const y1 = cy + r * Math.sin((start - 90) * Math.PI / 180);
    const x2 = cx + r * Math.cos((end - 90) * Math.PI / 180); const y2 = cy + r * Math.sin((end - 90) * Math.PI / 180);
    return `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${colors[i % colors.length]}" />`;
  }).join('');
  const legend = s.categories.filter((c) => c.name !== 'Savings').map((c, i) => `<span><span class="dot" style="background:${colors[i % colors.length]}"></span>${esc(c.name)} ${money(c.actual)}</span>`).join('');
  const recent = [...s.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).map((t) => `<div class="row"><div><strong>${esc(t.merchant)}</strong><div class="mut">${esc(t.date)} · ${esc(t.category)}</div></div><div>${money(t.amount)}</div></div>`).join('');
  const due = s.bills.filter((b) => b.status === 'Due');
  const dueTotal = due.reduce((t, b) => t + b.amount, 0);
  return `<h1>November at a glance</h1><p class="lede">${esc(s.household.name)} · ${esc(s.household.members)} · Income ${money(s.household.income)} this month.</p>
  <div class="cards">
    <div class="card"><div class="label">Income</div><div class="big">${money(s.household.income)}</div><div class="sub">Maya $4,100 · Jordan $2,850 · call-outs $290</div></div>
    <div class="card"><div class="label">Spent so far</div><div class="big">${money(spent)}</div><div class="sub">1–27 Nov, before savings</div></div>
    <div class="card"><div class="label">Saved</div><div class="big">${money(saved)}</div><div class="sub">16.6% savings rate</div></div>
    <div class="card"><div class="label">Still to spend</div><div class="big">${money(remaining)}</div><div class="sub">3 days left in November</div></div>
  </div>
  <div class="grid2">
    <div class="card"><h2>Budget vs actual</h2>${bars}<p><a href="#/budget">Open the full budget →</a></p></div>
    <div class="card"><h2>Where the money went</h2><svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Spending by category">${donut}<circle cx="90" cy="90" r="34" fill="#fff"/><text x="90" y="86" text-anchor="middle" font-size="16" font-weight="700">${money(spent)}</text><text x="90" y="104" text-anchor="middle" font-size="11" fill="#5c6f65">spent</text></svg><div class="legend">${legend}</div></div>
  </div>
  <div class="grid2">
    <div class="card"><h2>Recent transactions</h2>${recent}<p><a href="#/transactions">See all ${s.transactions.length} transactions →</a></p></div>
    <div class="card"><h2>Coming up</h2><p>${due.length} bills due · <strong>${money(dueTotal)}</strong> still to pay</p>${due.map((b) => `<div class="row"><div><strong>${esc(b.name)}</strong><div class="mut">Due ${esc(b.due)}</div></div><div>${money(b.amount)} <span class="pill due">Due</span></div></div>`).join('')}<p><a href="#/bills">All bills →</a></p><div class="note">💡 Dining out is $28 over plan. Groceries are $108 under — that covers it, with $80 to spare.</div></div>
  </div>`;
}

export function budgetPage(s) {
  const rows = s.categories.map((c) => {
    const left = c.planned - c.actual; const p = pct(c.actual, c.planned); const cls = c.actual > c.planned ? 'over' : p > 85 ? 'warn' : '';
    return `<tr><td><strong>${esc(c.name)}</strong><div class="mut">${esc(c.note)}</div></td><td><input type="number" min="0" step="10" value="${c.planned}" data-plan="${esc(c.name)}" aria-label="Planned for ${esc(c.name)}"> <button class="ghost small" data-save-plan="${esc(c.name)}">Save</button></td><td>${money(c.actual)}</td><td class="${left < 0 ? 'bad' : 'good'}">${money(left)}</td><td style="min-width:120px"><div class="bar ${cls}"><i style="width:${p}%"></i></div><div class="mut">${p}%</div></td></tr>`;
  }).join('');
  const tp = s.categories.reduce((t, c) => t + c.planned, 0); const ta = s.categories.reduce((t, c) => t + c.actual, 0);
  return `<h1>Budget — November 2026</h1><p class="lede">Planned ${money(tp)} · spent ${money(ta)} so far · ${money(tp - ta)} left in the plan. Change a planned amount and press Save — the totals update right away.</p>
  <div class="card"><table><thead><tr><th>Category</th><th>Planned</th><th>Actual</th><th>Left</th><th>Progress</th></tr></thead><tbody>${rows}</tbody></table></div>
  <div class="note">How we set the plan: housing and savings are fixed first, then groceries and transport from last month's average, then everything else. If a category goes over, we move money from another — we never just spend more.</div>`;
}

export function transactionsPage(s) {
  const cats = [...new Set(s.transactions.map((t) => t.category))];
  const rows = s.list.map((t) => `<tr><td>${esc(t.date)}</td><td>${esc(t.merchant)}</td><td>${esc(t.category)}</td><td>${money(t.amount)}</td></tr>`).join('');
  const total = s.list.reduce((t, x) => t + x.amount, 0);
  return `<h1>Transactions</h1><p class="lede">${s.list.length} shown · total ${money(total)}. Add one below — it appears in the list and in the Dashboard totals straight away.</p>
  <form class="add" id="add-form"><input name="merchant" placeholder="What was it? e.g. Kroger" required><input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount $" required><select name="category">${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select><input name="date" type="date" value="2026-11-27" required><button type="submit">Add</button></form>
  <div class="toolbar"><label>Category <select id="filter-cat"><option value="">All categories</option>${cats.map((c) => `<option ${s.filterCat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label><label>Search <input id="filter-q" type="search" placeholder="e.g. Kroger" value="${esc(s.filterQ)}"></label><label>Sort <select id="sort"><option value="new" ${s.sort === 'new' ? 'selected' : ''}>Newest first</option><option value="old" ${s.sort === 'old' ? 'selected' : ''}>Oldest first</option><option value="high" ${s.sort === 'high' ? 'selected' : ''}>Amount: high to low</option><option value="low" ${s.sort === 'low' ? 'selected' : ''}>Amount: low to high</option></select></label></div>
  <div class="card"><table><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th></tr></thead><tbody>${rows || '<tr><td colspan="4">No transactions match that filter.</td></tr>'}</tbody></table></div>`;
}

export function billsPage(s) {
  const due = s.bills.filter((b) => b.status === 'Due'); const paid = s.bills.filter((b) => b.status === 'Paid');
  const dueTotal = due.reduce((t, b) => t + b.amount, 0); const paidTotal = paid.reduce((t, b) => t + b.amount, 0);
  const row = (b) => `<tr><td><strong>${esc(b.name)}</strong></td><td>${money(b.amount)}</td><td>${esc(b.due)}</td><td><span class="pill ${b.status === 'Paid' ? 'paid' : 'due'}">${esc(b.status)}</span></td><td>${b.status === 'Due' ? `<button class="small" data-pay="${esc(b.name)}">Mark paid</button>` : '✓ Paid'}</td></tr>`;
  return `<h1>Bills &amp; subscriptions</h1><p class="lede">Due ${money(dueTotal)} · paid ${money(paidTotal)} this month. Marking a bill paid moves it to Paid and updates the totals.</p>
  <div class="card"><table><thead><tr><th>Bill</th><th>Amount</th><th>Due</th><th>Status</th><th></th></tr></thead><tbody>${s.bills.map(row).join('')}</tbody></table></div>
  <div class="note">Autopay is on for rent, electric, internet and insurance. Phone, gym and after-school are paid by hand — that is why they are still Due.</div>`;
}

export function goalsPage(s) {
  return `<h1>Savings goals</h1><p class="lede">Four goals, one household. Press “Add $50” and the progress bar and percentage move immediately.</p>
  <div class="grid2">${s.goals.map((g) => { const p = pct(g.saved, g.target); return `<div class="card"><h3>${esc(g.name)}</h3><div class="big">${money(g.saved)} <span class="mut" style="font-size:15px">of ${money(g.target)}</span></div><div class="bar"><i style="width:${p}%"></i></div><p class="mut">${p}% · ${money(g.target - g.saved)} to go</p><p>${esc(g.note)}</p><button data-goal="${esc(g.name)}">Add $50</button></div>`; }).join('')}</div>`;
}

export function reportsPage(s) {
  const max = Math.max(...s.monthlyTrend.map((m) => m.spent));
  const bars = s.monthlyTrend.map((m) => `<div style="flex:1;text-align:center"><div style="height:${Math.round((m.spent / max) * 140)}px;background:var(--green);border-radius:6px 6px 0 0" title="${esc(m.month)} ${money(m.spent)}"></div><div class="mut">${esc(m.month)}</div><div style="font-size:12px">${money(m.spent)}</div></div>`).join('');
  const avg = Math.round(s.monthlyTrend.reduce((t, m) => t + m.spent, 0) / s.monthlyTrend.length);
  const top = [...s.categories].filter((c) => c.name !== 'Savings').sort((a, b) => b.actual - a.actual).slice(0, 3);
  return `<h1>Reports — 2026 so far</h1><p class="lede">Average monthly spending (before savings): ${money(avg)}. November so far is the lowest month this year.</p>
  <div class="card"><h2>Monthly spending</h2><div style="display:flex;gap:8px;align-items:flex-end;height:190px">${bars}</div></div>
  <div class="grid2"><div class="card"><h2>Biggest categories in November</h2>${top.map((c, i) => `<div class="row"><div>${i + 1}. <strong>${esc(c.name)}</strong></div><div>${money(c.actual)}</div></div>`).join('')}<p class="mut">Housing is fixed rent. After that, groceries and transport are where small changes matter most.</p></div>
  <div class="card"><h2>What we learned</h2><p>• Dining out is $28 over plan — two extra pizza nights.<br>• Groceries are $108 under plan, so the month still balances.<br>• Savings held at $1,200 every month this year.<br>• July was the most expensive month ($5,120) — summer camp for both kids.</p><p><a href="#/budget">Adjust December's budget →</a></p></div></div>`;
}

export function missing() { return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the Dashboard</a>.</p>`; }
