// ===== APP LOGIC =====

// ---- CLOCK ----
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent =
    now.toLocaleTimeString("en-IN", { hour12: false });
}
setInterval(updateClock, 1000);
updateClock();

// ---- TAB NAVIGATION ----
const PAGE_TITLES = {
  production: ["Coal Production Data", "Production"],
  predictive:  ["Predictive Analysis", "Predictive"],
  machines:    ["Machine Monitoring", "Machines"],
};

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;

    // Update nav active
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Update tab panels
    document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
    document.getElementById(`tab-${tab}`).classList.add("active");

    // Update title
    const [title, sub] = PAGE_TITLES[tab];
    document.getElementById("pageTitle").textContent = title;
    document.getElementById("breadSub").textContent = sub;

    // Init charts for that tab
    setTimeout(() => {
      if (tab === "production")  { initProductionChart(); initLayerChart(); }
      if (tab === "predictive")  { initForecastChart();   initRiskChart();  }
      if (tab === "machines")    { initSensorChart();     initMaintChart(); }
    }, 50);
  });
});

// ---- PRODUCTION TABLE ----
function buildProductionTable() {
  const tbody = document.getElementById("productionTable");
  tbody.innerHTML = PRODUCTION_LOG.map(row => {
    const cls = row.status === "ok" ? "status-ok" : row.status === "warn" ? "status-warn" : "status-bad";
    const label = row.status === "ok" ? "NORMAL" : row.status === "warn" ? "CAUTION" : "FAULT";
    return `<tr>
      <td>${row.date}</td>
      <td>Shift ${row.shift}</td>
      <td>${row.zone}</td>
      <td>${row.output.toLocaleString()}</td>
      <td>${row.efficiency}%</td>
      <td><span class="${cls}">${label}</span></td>
    </tr>`;
  }).join("");
}
buildProductionTable();

// ---- ALERT LIST ----
function buildAlerts() {
  const el = document.getElementById("alertList");
  el.innerHTML = ALERTS.map(a => `
    <div class="alert-item">
      <div class="alert-dot ${a.level}"></div>
      <div>
        <div class="alert-title">${a.title}</div>
        <div class="alert-meta">${a.meta}</div>
      </div>
      <span class="alert-tag tag-${a.level}">${a.tag}</span>
    </div>
  `).join("");
}
buildAlerts();

// ---- MACHINE GRID ----
function getMiniBarColor(pct) {
  if (pct >= 90) return "#ff3d5a";
  if (pct >= 70) return "#f0a500";
  return "#00c8ff";
}
function getTempClass(temp) {
  if (temp >= 100) return "hot";
  if (temp >= 80)  return "warn";
  return "ok";
}
function getVibClass(vib) {
  if (vib >= 7) return "hot";
  if (vib >= 4) return "warn";
  return "ok";
}

function buildMachineGrid() {
  const grid = document.getElementById("machineGrid");
  grid.innerHTML = MACHINES.map(m => `
    <div class="machine-card ${m.status}">
      <div class="machine-status-bar ${m.status}"></div>
      <div class="machine-name">${m.name}</div>
      <div class="machine-type">${m.type}</div>
      <div class="machine-metrics">
        <div class="metric-row">
          <span class="metric-label">Temperature</span>
          <span class="metric-val ${getTempClass(m.temp)}">${m.temp}°C</span>
        </div>
        <div class="mini-gauge">
          <div class="mini-gauge-fill" style="width:${Math.min(m.temp/120*100,100)}%; background:${m.temp>=100?"#ff3d5a":m.temp>=80?"#f0a500":"#00c8ff"}"></div>
        </div>
        <div class="metric-row">
          <span class="metric-label">Vibration</span>
          <span class="metric-val ${getVibClass(m.vib)}">${m.vib} mm/s</span>
        </div>
        <div class="mini-gauge">
          <div class="mini-gauge-fill" style="width:${Math.min(m.vib/10*100,100)}%; background:${m.vib>=7?"#ff3d5a":m.vib>=4?"#f0a500":"#00e57a"}"></div>
        </div>
        <div class="metric-row">
          <span class="metric-label">Load</span>
          <span class="metric-val" style="color:${getMiniBarColor(m.load)}">${m.load}%</span>
        </div>
        <div class="mini-gauge">
          <div class="mini-gauge-fill" style="width:${m.load}%; background:${getMiniBarColor(m.load)}"></div>
        </div>
      </div>
      <div class="machine-footer">
        <span class="uptime-label">Uptime</span>
        <span class="uptime-val">${m.uptime}</span>
      </div>
    </div>
  `).join("");
}
buildMachineGrid();

// ---- INIT DEFAULT TAB CHARTS ----
window.addEventListener("load", () => {
  initProductionChart();
  initLayerChart();
});

// ---- CHIP CONTROLS (time range) ----
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    chip.parentElement.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    // In a real app, reload chart data for the selected range
    initProductionChart();
  });
});

// ---- LIVE KPI JITTER (simulates real-time) ----
function jitter(base, range) {
  return (base + Math.floor(Math.random() * range * 2) - range).toLocaleString();
}
setInterval(() => {
  const el = document.getElementById("kpi-output");
  if (el) el.innerHTML = jitter(4280, 15) + " <span>MT</span>";
}, 4000);

// ---- EXPORT CSV ----
function exportCSV() {
  const header = ["Date","Shift","Zone","Output (MT)","Efficiency %","Status"];
  const rows = PRODUCTION_LOG.map(r =>
    [r.date, `Shift ${r.shift}`, r.zone, r.output, r.efficiency, r.status].join(",")
  );
  const csv = [header.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "mine_production_export.csv";
  a.click();
}
