const BENCHMARKS = {
  saas:          { cac: 150, conversion: 8,  churn: 5,  repeat: 60, margin: 65 },
  ecommerce:     { cac: 80,  conversion: 3,  churn: 40, repeat: 35, margin: 20 },
  fintech:       { cac: 200, conversion: 6,  churn: 10, repeat: 50, margin: 40 },
  healthcare:    { cac: 300, conversion: 5,  churn: 15, repeat: 55, margin: 30 },
  manufacturing: { cac: 500, conversion: 10, churn: 20, repeat: 40, margin: 25 },
  services:      { cac: 200, conversion: 12, churn: 25, repeat: 45, margin: 35 },
  other:         { cac: 200, conversion: 5,  churn: 25, repeat: 40, margin: 30 },
  food_delivery: {cac: 183, conversion: 5.6,  churn: 25.1, repeat: 73.2, margin: -10.4},
  ecommerce:     {cac: 180, conversion: 6.0,  churn: 34.3, repeat: 66.8, margin: 12.3},
  edtech:        {cac: 708, conversion: 35.8, churn: 33.3, repeat: 56.2, margin: -94.7},
};

function analyze() {
  const name     = document.getElementById('companyName').value || 'Your Company';
  const industry = document.getElementById('industry').value;
  const revenue  = parseFloat(document.getElementById('revenue').value) || 0;
  const cost     = parseFloat(document.getElementById('totalCost').value) || 0;
  const cac      = parseFloat(document.getElementById('cac').value) || 0;
  const conv     = parseFloat(document.getElementById('conversionRate').value) || 0;
  const churn    = parseFloat(document.getElementById('churnRate').value) || 0;
  const repeat   = parseFloat(document.getElementById('repeatCustomers').value) || 0;
  const costUnit = parseFloat(document.getElementById('costPerUnit').value) || 0;

  const bench = BENCHMARKS[industry];
  const margin = revenue > 0 ? ((revenue - cost) / revenue) * 100 : 0;

  // --- SCORE CALCULATION ---
  let score = 100;
  const issues = [], suggestions = [];

  // CAC (lower is better)
  if (cac > bench.cac * 1.5) { score -= 20; issues.push({ text: 'Very High CAC — you\'re spending too much to acquire customers', icon: '💸' }); suggestions.push({ text: 'Improve marketing targeting & focus on organic / referral channels', icon: '🎯' }); }
  else if (cac > bench.cac * 1.1) { score -= 10; issues.push({ text: 'CAC is above industry benchmark', icon: '📈' }); suggestions.push({ text: 'Audit paid campaigns and optimise spend per channel', icon: '📊' }); }

  // Conversion (higher is better)
  if (conv < bench.conversion * 0.6) { score -= 20; issues.push({ text: 'Low Conversion Rate — most leads are not converting', icon: '🔻' }); suggestions.push({ text: 'Optimise your conversion funnel and landing pages with A/B testing', icon: '🧪' }); }
  else if (conv < bench.conversion * 0.9) { score -= 10; issues.push({ text: 'Conversion Rate slightly below benchmark', icon: '📉' }); suggestions.push({ text: 'Review and simplify your checkout or sign-up flow', icon: '✂️' }); }

  // Churn (lower is better)
  if (churn > bench.churn * 1.5) { score -= 20; issues.push({ text: 'Very High Churn Rate — customers are leaving quickly', icon: '🚨' }); suggestions.push({ text: 'Launch customer success & retention programs immediately', icon: '🤝' }); }
  else if (churn > bench.churn * 1.1) { score -= 10; issues.push({ text: 'Churn Rate above benchmark — retention needs work', icon: '⚠️' }); suggestions.push({ text: 'Introduce loyalty programs and proactive customer support', icon: '🎁' }); }

  // Repeat customers (higher is better)
  if (repeat < bench.repeat * 0.6) { score -= 15; issues.push({ text: 'Low Repeat Customer Rate — poor customer lifetime value', icon: '🔄' }); suggestions.push({ text: 'Focus on post-purchase engagement and re-marketing', icon: '📬' }); }
  else if (repeat < bench.repeat * 0.9) { score -= 7; issues.push({ text: 'Repeat Customer Rate below expectation', icon: '📌' }); suggestions.push({ text: 'Build a loyalty reward programme to incentivise return purchases', icon: '⭐' }); }

  // Margin
  if (margin < 10) { score -= 15; issues.push({ text: 'Very low profit margin — costs are eating revenue', icon: '💀' }); suggestions.push({ text: 'Review cost structure and negotiate supplier rates', icon: '🔍' }); }
  else if (margin < bench.margin * 0.7) { score -= 7; issues.push({ text: 'Profit margin below industry average', icon: '📊' }); suggestions.push({ text: 'Identify high-cost areas and streamline operations', icon: '⚙️' }); }

  score = Math.max(0, Math.min(100, score));

  // --- STATUS ---
  let statusClass, statusEmoji, statusText, statusSub;
  if (score >= 70) { statusClass = 'good'; statusEmoji = '✅'; statusText = 'Healthy'; statusSub = name + ' shows strong fundamentals and is on a solid growth path.'; }
  else if (score >= 45) { statusClass = 'average'; statusEmoji = '⚠️'; statusText = 'Moderate'; statusSub = name + ' has opportunities for improvement in key areas.'; }
  else { statusClass = 'risk'; statusEmoji = '🔴'; statusText = 'At Risk'; statusSub = name + ' has critical issues that need immediate attention.'; }

  // No issues? Add a positive note
  if (issues.length === 0) { issues.push({ text: 'No major issues detected — great fundamentals!', icon: '✅' }); }
  if (suggestions.length === 0) { suggestions.push({ text: 'Keep monitoring KPIs quarterly and maintain growth momentum', icon: '📈' }); }

  // --- RENDER STATUS ---
  const sc = document.getElementById('statusCard');
  sc.className = 'status-card ' + statusClass;
  document.getElementById('statusLabel').textContent = statusText + ' ' + statusEmoji;
  document.getElementById('statusSublabel').textContent = statusSub;
  document.getElementById('scoreNum').textContent = score;

  const circ = document.getElementById('scoreCircle');
  const circumference = 251.2;
  requestAnimationFrame(() => {
    circ.style.strokeDashoffset = circumference - (score / 100) * circumference;
  });

  // --- ISSUES ---
  const il = document.getElementById('issuesList');
  il.innerHTML = '';
  issues.forEach(i => {
    il.innerHTML += `<div class="list-item"><div class="bullet issue">${i.icon}</div><div>${i.text}</div></div>`;
  });

  // --- SUGGESTIONS ---
  const sl = document.getElementById('suggestionsList');
  sl.innerHTML = '';
  suggestions.forEach(s => {
    sl.innerHTML += `<div class="list-item"><div class="bullet suggestion">${s.icon}</div><div>${s.text}</div></div>`;
  });

  // --- COMPARISON TABLE ---
  const metrics = [
    { label: 'CAC',               you: cac   > 0 ? '₹' + cac.toLocaleString()   : '—', bench: '₹' + bench.cac,                    good: cac   <= bench.cac * 1.1 && cac > 0,   bad: cac   > bench.cac * 1.5 },
    { label: 'Conversion Rate',   you: conv  > 0 ? conv + '%'   : '—',               bench: bench.conversion + '%',              good: conv  >= bench.conversion * 0.9,        bad: conv  < bench.conversion * 0.6 },
    { label: 'Churn Rate',        you: churn > 0 ? churn + '%'  : '—',               bench: bench.churn + '%',                   good: churn <= bench.churn * 1.1 && churn > 0, bad: churn > bench.churn * 1.5 },
    { label: 'Repeat Customers',  you: repeat> 0 ? repeat + '%' : '—',               bench: bench.repeat + '%',                  good: repeat >= bench.repeat * 0.9,           bad: repeat < bench.repeat * 0.6 },
    { label: 'Profit Margin',     you: revenue > 0 ? margin.toFixed(1) + '%' : '—', bench: bench.margin + '%',                  good: margin >= bench.margin * 0.9,           bad: margin < 10 },
  ];

  const tbody = document.getElementById('comparisonBody');
  tbody.innerHTML = '';
  metrics.forEach(m => {
    let icon = '🟡'; let youColor = 'var(--yellow)';
    if (m.good) { icon = '✅'; youColor = 'var(--green)'; }
    if (m.bad)  { icon = '❌'; youColor = 'var(--red)'; }
    tbody.innerHTML += `<tr>
      <td class="metric-name">${m.label}</td>
      <td class="you-val" style="color:${youColor}">${m.you}</td>
      <td class="bench-val">${m.bench}</td>
      <td class="status-dot">${icon}</td>
    </tr>`;
  });

  // --- BARS ---
  const bars = [
    { label: 'CAC', youVal: cac, benchVal: bench.cac, prefix:'₹', lowerBetter: true },
    { label: 'Churn Rate', youVal: churn, benchVal: bench.churn, suffix:'%', lowerBetter: true },
    { label: 'Conversion', youVal: conv,  benchVal: bench.conversion, suffix:'%', lowerBetter: false },
    { label: 'Repeat Customers', youVal: repeat, benchVal: bench.repeat, suffix:'%', lowerBetter: false },
  ].filter(b => b.youVal > 0);

  const bs = document.getElementById('barsSection');
  bs.innerHTML = '';

  if (bars.length) {
    bs.innerHTML = `<div class="bar-legend" style="margin-bottom:16px">
      <span><div class="leg-dot" style="background:var(--accent)"></div> Your Company</span>
      <span><div class="leg-dot" style="background:var(--muted)"></div> Benchmark</span>
    </div>`;

    bars.forEach(b => {
      const max = Math.max(b.youVal, b.benchVal) * 1.3;
      const youPct = (b.youVal / max) * 100;
      const benchPct = (b.benchVal / max) * 100;
      const isGood = b.lowerBetter ? b.youVal <= b.benchVal : b.youVal >= b.benchVal;
      const fillColor = isGood ? 'var(--green)' : 'var(--red)';
      const youLabel = (b.prefix||'') + b.youVal.toLocaleString() + (b.suffix||'');
      const benchLabel = (b.prefix||'') + b.benchVal + (b.suffix||'');

      bs.innerHTML += `<div class="bar-row">
        <div class="bar-labels">
          <span style="color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.05em">${b.label}</span>
          <span style="font-size:12px;color:var(--muted)">You: <b style="color:${fillColor}">${youLabel}</b> &nbsp;·&nbsp; Benchmark: ${benchLabel}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:0%;background:${fillColor}" data-w="${youPct.toFixed(1)}"></div>
          <div class="bar-benchmark-line" style="left:${benchPct.toFixed(1)}%"></div>
        </div>
      </div>`;
    });

    // Animate bars
    setTimeout(() => {
      document.querySelectorAll('.bar-fill').forEach(el => {
        el.style.width = el.dataset.w + '%';
      });
    }, 100);
  }

  // --- FINANCIAL SUMMARY ---
  const profitLoss = revenue - cost;
  const fs = document.getElementById('financialSummary');
  const fmt = n => n >= 10000000 ? '₹' + (n/10000000).toFixed(2) + 'Cr' : n >= 100000 ? '₹' + (n/100000).toFixed(2) + 'L' : '₹' + n.toLocaleString();
  const stats = [
    { label: 'Revenue', val: revenue > 0 ? fmt(revenue) : '—', color: 'var(--accent)', icon: '📈' },
    { label: 'Total Cost', val: cost > 0 ? fmt(cost) : '—', color: 'var(--yellow)', icon: '📦' },
    { label: 'Profit / Loss', val: revenue > 0 ? fmt(Math.abs(profitLoss)) + (profitLoss < 0 ? ' (Loss)' : '') : '—', color: profitLoss >= 0 ? 'var(--green)' : 'var(--red)', icon: profitLoss >= 0 ? '💚' : '🔴' },
  ];
  fs.innerHTML = stats.map(s => `
    <div style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:20px;display:flex;flex-direction:column;gap:8px;">
      <div style="font-size:20px">${s.icon}</div>
      <div style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)">${s.label}</div>
      <div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:700;color:${s.color}">${s.val}</div>
    </div>`).join('');

  // --- SHOW ---
  const res = document.getElementById('results');
  res.style.display = 'flex';
  setTimeout(() => res.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
}
