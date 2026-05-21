// ===== CHART CONFIGURATIONS =====

const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
};

const GRID_STYLE = {
  color: "rgba(26,48,80,0.6)",
  drawBorder: false,
};

const TICK_STYLE = {
  color: "#5a7a9a",
  font: { family: "'Share Tech Mono'", size: 10 },
};

let charts = {};

function destroyChart(key) {
  if (charts[key]) { charts[key].destroy(); delete charts[key]; }
}

// ---- PRODUCTION CHART ----
function initProductionChart() {
  destroyChart("production");
  const ctx = document.getElementById("productionChart");
  if (!ctx) return;
  charts.production = new Chart(ctx, {
    type: "bar",
    data: {
      labels: WEEKLY_PRODUCTION.labels,
      datasets: [
        {
          label: "Actual",
          data: WEEKLY_PRODUCTION.actual,
          backgroundColor: "rgba(0,200,255,0.18)",
          borderColor: "#00c8ff",
          borderWidth: 2,
          borderRadius: 4,
        },
        {
          label: "Target",
          data: WEEKLY_PRODUCTION.target,
          type: "line",
          borderColor: "#f0a500",
          borderWidth: 2,
          borderDash: [6, 3],
          pointRadius: 0,
          fill: false,
          tension: 0.4,
        },
      ],
    },
    options: {
      ...CHART_DEFAULTS,
      plugins: { legend: { display: true, labels: { color: "#5a7a9a", font: { family: "'Share Tech Mono'", size: 10 } } } },
      scales: {
        x: { grid: GRID_STYLE, ticks: TICK_STYLE },
        y: { grid: GRID_STYLE, ticks: TICK_STYLE },
      },
    },
  });
}

// ---- LAYER PIE CHART ----
function initLayerChart() {
  destroyChart("layer");
  const ctx = document.getElementById("layerChart");
  if (!ctx) return;
  charts.layer = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: LAYER_DATA.labels,
      datasets: [{
        data: LAYER_DATA.values,
        backgroundColor: ["#00c8ff","#00e57a","#f0a500","#ff3d5a"],
        borderColor: "#0d1520",
        borderWidth: 3,
        hoverOffset: 6,
      }],
    },
    options: {
      ...CHART_DEFAULTS,
      cutout: "65%",
      plugins: {
        legend: {
          display: true,
          position: "bottom",
          labels: { color: "#5a7a9a", font: { family: "'Share Tech Mono'", size: 9 }, boxWidth: 10, padding: 8 },
        },
      },
    },
  });
}

// ---- FORECAST CHART ----
function initForecastChart() {
  destroyChart("forecast");
  const ctx = document.getElementById("forecastChart");
  if (!ctx) return;
  charts.forecast = new Chart(ctx, {
    type: "line",
    data: {
      labels: FORECAST_DATA.labels,
      datasets: [
        {
          label: "Predicted",
          data: FORECAST_DATA.predicted,
          borderColor: "#00c8ff",
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          tension: 0.4,
        },
        {
          label: "Upper Bound",
          data: FORECAST_DATA.upper,
          borderColor: "rgba(0,200,255,0.2)",
          borderWidth: 1,
          pointRadius: 0,
          fill: "+1",
          backgroundColor: "rgba(0,200,255,0.06)",
          tension: 0.4,
        },
        {
          label: "Lower Bound",
          data: FORECAST_DATA.lower,
          borderColor: "rgba(0,200,255,0.2)",
          borderWidth: 1,
          pointRadius: 0,
          fill: false,
          tension: 0.4,
        },
      ],
    },
    options: {
      ...CHART_DEFAULTS,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: GRID_STYLE, ticks: { ...TICK_STYLE, maxTicksLimit: 8 } },
        y: { grid: GRID_STYLE, ticks: TICK_STYLE },
      },
    },
  });
}

// ---- RISK BAR CHART ----
function initRiskChart() {
  destroyChart("risk");
  const ctx = document.getElementById("riskChart");
  if (!ctx) return;
  charts.risk = new Chart(ctx, {
    type: "bar",
    data: {
      labels: RISK_DATA.labels,
      datasets: [{
        data: RISK_DATA.values,
        backgroundColor: RISK_DATA.values.map(v =>
          v >= 70 ? "rgba(255,61,90,0.6)" :
          v >= 40 ? "rgba(240,165,0,0.6)" :
                    "rgba(0,200,255,0.4)"
        ),
        borderColor: RISK_DATA.values.map(v =>
          v >= 70 ? "#ff3d5a" :
          v >= 40 ? "#f0a500" :
                    "#00c8ff"
        ),
        borderWidth: 2,
        borderRadius: 4,
      }],
    },
    options: {
      ...CHART_DEFAULTS,
      indexAxis: "y",
      scales: {
        x: { grid: GRID_STYLE, ticks: TICK_STYLE, max: 100 },
        y: { grid: { display: false }, ticks: TICK_STYLE },
      },
    },
  });
}

// ---- SENSOR TREND CHART ----
function initSensorChart() {
  destroyChart("sensor");
  const ctx = document.getElementById("sensorChart");
  if (!ctx) return;
  charts.sensor = new Chart(ctx, {
    type: "line",
    data: {
      labels: SENSOR_24H.labels,
      datasets: [
        {
          label: "Vibration (mm/s)",
          data: SENSOR_24H.vibration,
          borderColor: "#ff3d5a",
          borderWidth: 2,
          pointRadius: 0,
          fill: true,
          backgroundColor: "rgba(255,61,90,0.06)",
          tension: 0.4,
          yAxisID: "y",
        },
        {
          label: "Temperature (°C)",
          data: SENSOR_24H.temperature,
          borderColor: "#f0a500",
          borderWidth: 2,
          pointRadius: 0,
          fill: true,
          backgroundColor: "rgba(240,165,0,0.06)",
          tension: 0.4,
          yAxisID: "y1",
        },
      ],
    },
    options: {
      ...CHART_DEFAULTS,
      plugins: { legend: { display: true, labels: { color: "#5a7a9a", font: { family: "'Share Tech Mono'", size: 10 } } } },
      scales: {
        x:  { grid: GRID_STYLE, ticks: { ...TICK_STYLE, maxTicksLimit: 12 } },
        y:  { grid: GRID_STYLE, ticks: TICK_STYLE, position: "left" },
        y1: { grid: { display: false }, ticks: TICK_STYLE, position: "right" },
      },
    },
  });
}

// ---- MAINTENANCE DONUT CHART ----
function initMaintChart() {
  destroyChart("maint");
  const ctx = document.getElementById("maintChart");
  if (!ctx) return;
  charts.maint = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: MAINTENANCE_DATA.labels,
      datasets: [{
        data: MAINTENANCE_DATA.values,
        backgroundColor: ["#00e57a","#ff3d5a","#00c8ff","#f0a500"],
        borderColor: "#0d1520",
        borderWidth: 3,
        hoverOffset: 6,
      }],
    },
    options: {
      ...CHART_DEFAULTS,
      cutout: "60%",
      plugins: {
        legend: {
          display: true,
          position: "bottom",
          labels: { color: "#5a7a9a", font: { family: "'Share Tech Mono'", size: 9 }, boxWidth: 10, padding: 8 },
        },
      },
    },
  });
}
