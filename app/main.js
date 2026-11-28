// Hearth & Ledger: hash routes, all state in memory seeded from data.js.
//   #/               Dashboard
//   #/budget         Budget planner (edit planned amounts)
//   #/transactions   Transactions (filter, search, sort, add)
//   #/bills          Bills (mark paid)
//   #/goals          Savings goals (add $50)
//   #/reports        Monthly reports
// window.__shotReady is false while a page renders and true once it is on screen.
import { household, categories, transactions, bills, goals, monthlyTrend } from './data.js';
import { dashboard, budgetPage, transactionsPage, billsPage, goalsPage, reportsPage, missing } from './views.js';

const state = {
  household, categories: JSON.parse(JSON.stringify(categories)),
  transactions: JSON.parse(JSON.stringify(transactions)),
  bills: JSON.parse(JSON.stringify(bills)),
  goals: JSON.parse(JSON.stringify(goals)), monthlyTrend,
  filterCat: '', filterQ: '', sort: 'new', list: [],
};
const app = document.getElementById('app');

function applyList() {
  let list = [...state.transactions];
  if (state.filterCat) list = list.filter((t) => t.category === state.filterCat);
  if (state.filterQ) { const q = state.filterQ.toLowerCase(); list = list.filter((t) => t.merchant.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)); }
  if (state.sort === 'new') list.sort((a, b) => b.date.localeCompare(a.date));
  if (state.sort === 'old') list.sort((a, b) => a.date.localeCompare(b.date));
  if (state.sort === 'high') list.sort((a, b) => b.amount - a.amount);
  if (state.sort === 'low') list.sort((a, b) => a.amount - b.amount);
  state.list = list;
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === hash));
  if (hash === '#/' || hash === '#') { document.title = 'Hearth & Ledger — Household Budget'; app.innerHTML = dashboard(state); }
  else if (hash === '#/budget') { document.title = 'Budget | Hearth & Ledger'; app.innerHTML = budgetPage(state); }
  else if (hash === '#/transactions') { applyList(); document.title = 'Transactions | Hearth & Ledger'; app.innerHTML = transactionsPage(state); }
  else if (hash === '#/bills') { document.title = 'Bills | Hearth & Ledger'; app.innerHTML = billsPage(state); }
  else if (hash === '#/goals') { document.title = 'Goals | Hearth & Ledger'; app.innerHTML = goalsPage(state); }
  else if (hash === '#/reports') { document.title = 'Reports | Hearth & Ledger'; app.innerHTML = reportsPage(state); }
  else { document.title = 'Not found | Hearth & Ledger'; app.innerHTML = missing(); }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

document.addEventListener('click', (e) => {
  const pay = e.target.closest('[data-pay]');
  if (pay) { const b = state.bills.find((x) => x.name === pay.dataset.pay); if (b) b.status = 'Paid'; render(); return; }
  const goal = e.target.closest('[data-goal]');
  if (goal) { const g = state.goals.find((x) => x.name === goal.dataset.goal); if (g) g.saved = Math.min(g.target, g.saved + 50); render(); return; }
  const save = e.target.closest('[data-save-plan]');
  if (save) {
    const input = document.querySelector(`[data-plan="${CSS.escape(save.dataset.savePlan)}"]`);
    const c = state.categories.find((x) => x.name === save.dataset.savePlan);
    if (c && input && Number(input.value) >= 0) { c.planned = Number(input.value); render(); }
    return;
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'add-form') return;
  e.preventDefault();
  const f = new FormData(e.target);
  const amount = Number(f.get('amount'));
  if (!f.get('merchant') || !(amount > 0)) return;
  const t = { date: String(f.get('date') || '2026-11-27'), merchant: String(f.get('merchant')), category: String(f.get('category')), amount };
  state.transactions.push(t);
  const cat = state.categories.find((c) => c.name === t.category);
  if (cat) cat.actual = Math.round((cat.actual + amount) * 100) / 100;
  render();
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'filter-q') { state.filterQ = e.target.value; applyList(); const pos = e.target.selectionStart; render(); const el = document.getElementById('filter-q'); if (el) { el.focus(); el.setSelectionRange(pos, pos); } }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'filter-cat') { state.filterCat = e.target.value; render(); }
  if (e.target.id === 'sort') { state.sort = e.target.value; render(); }
});

window.addEventListener('hashchange', render);
render();
