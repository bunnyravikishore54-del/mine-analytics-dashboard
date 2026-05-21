// ===== MOCK DATA =====

const PRODUCTION_LOG = [
  { date:"2025-05-21", shift:"A", zone:"Zone-1", output:1480, efficiency:96, status:"ok" },
  { date:"2025-05-21", shift:"B", zone:"Zone-2", output:1350, efficiency:88, status:"ok" },
  { date:"2025-05-21", shift:"C", zone:"Zone-3", output:1450, efficiency:92, status:"ok" },
  { date:"2025-05-20", shift:"A", zone:"Zone-1", output:1290, efficiency:84, status:"ok" },
  { date:"2025-05-20", shift:"B", zone:"Zone-2", output:980,  efficiency:63, status:"warn" },
  { date:"2025-05-20", shift:"C", zone:"Zone-3", output:1510, efficiency:98, status:"ok" },
  { date:"2025-05-19", shift:"A", zone:"Zone-1", output:1420, efficiency:93, status:"ok" },
  { date:"2025-05-19", shift:"B", zone:"Zone-2", output:1380, efficiency:90, status:"ok" },
  { date:"2025-05-19", shift:"C", zone:"Zone-3", output:650,  efficiency:42, status:"bad" },
  { date:"2025-05-18", shift:"A", zone:"Zone-1", output:1500, efficiency:98, status:"ok" },
  { date:"2025-05-18", shift:"B", zone:"Zone-2", output:1440, efficiency:94, status:"ok" },
  { date:"2025-05-18", shift:"C", zone:"Zone-3", output:1390, efficiency:91, status:"ok" },
];

const WEEKLY_PRODUCTION = {
  labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
  actual: [3820, 3960, 4280, 3780, 4100, 3650, 4280],
  target: [4000, 4000, 4000, 4000, 4000, 3500, 4000],
};

const LAYER_DATA = {
  labels: ["Seam-A","Seam-B","Seam-C","Open Cast"],
  values: [32, 28, 22, 18],
};

const FORECAST_DATA = {
  labels: Array.from({length: 30}, (_, i) => `D+${i+1}`),
  predicted: [4300,4280,4350,4400,4250,4150,4320,4420,4380,4310,
               4290,4350,4400,4450,4300,4250,4380,4420,4360,4310,
               4290,4340,4380,4420,4360,4310,4290,4350,4400,4420],
  lower:     [4100,4080,4150,4200,4050,3950,4120,4220,4180,4110,
               4090,4150,4200,4250,4100,4050,4180,4220,4160,4110,
               4090,4140,4180,4220,4160,4110,4090,4150,4200,4220],
  upper:     [4500,4480,4550,4600,4450,4350,4520,4620,4580,4510,
               4490,4550,4600,4650,4500,4450,4580,4620,4560,4510,
               4490,4540,4580,4620,4560,4510,4490,4550,4600,4620],
};

const RISK_DATA = {
  labels: ["Belt Conv #3","Drill Rig #1","Haul Truck #7","Crusher #2","Pump Stn #5"],
  values: [87, 54, 38, 21, 12],
};

const ALERTS = [
  { level:"critical", title:"Belt Conveyor #3 — Vibration threshold exceeded", meta:"Zone-2 · Detected 14 min ago · Sensor V-302", tag:"CRITICAL" },
  { level:"warning",  title:"Haul Truck #7 — Engine temp rising (108°C)", meta:"Zone-1 · Detected 42 min ago · Sensor T-107", tag:"WARNING" },
  { level:"warning",  title:"Drill Rig #1 — Bearing wear pattern detected", meta:"Zone-3 · Detected 2h ago · ML Model confidence: 94%", tag:"WARNING" },
  { level:"info",     title:"Crusher #2 — Scheduled lubrication due in 8 hrs", meta:"Zone-1 · Maintenance window: 22:00 IST", tag:"INFO" },
  { level:"info",     title:"Water Pump Station #5 — Efficiency drop 3%", meta:"Zone-2 · Monitoring — threshold not breached", tag:"INFO" },
];

const MACHINES = [
  { id:"BC-3",  name:"Belt Conveyor #3",   type:"Material Transport",  status:"critical", temp:78, vib:8.7, load:92, uptime:"96.2%" },
  { id:"DR-1",  name:"Drill Rig #1",       type:"Rotary Drilling",     status:"warning",  temp:102,vib:4.2, load:78, uptime:"99.1%" },
  { id:"HT-7",  name:"Haul Truck #7",      type:"Heavy Transport",     status:"warning",  temp:108,vib:3.1, load:65, uptime:"87.4%" },
  { id:"CR-2",  name:"Crusher #2",         type:"Primary Crusher",     status:"ok",       temp:55, vib:2.2, load:81, uptime:"99.8%" },
  { id:"PS-5",  name:"Pump Station #5",    type:"Dewatering",          status:"ok",       temp:42, vib:1.1, load:44, uptime:"100%" },
  { id:"BC-1",  name:"Belt Conveyor #1",   type:"Material Transport",  status:"ok",       temp:51, vib:1.8, load:76, uptime:"99.5%" },
  { id:"EX-3",  name:"Excavator #3",       type:"Hydraulic Shovel",    status:"ok",       temp:68, vib:2.9, load:88, uptime:"98.7%" },
  { id:"VE-12", name:"Ventilation Fan #12",type:"Mine Ventilation",    status:"ok",       temp:38, vib:0.9, load:60, uptime:"100%" },
];

const SENSOR_24H = {
  labels: Array.from({length: 24}, (_, i) => `${i}:00`),
  vibration: [2.1,2.0,2.2,2.3,2.1,2.4,3.1,4.2,5.8,7.2,8.1,8.7,
               8.4,8.9,8.6,7.8,7.2,6.5,5.9,5.2,4.8,4.1,3.7,3.2],
  temperature:[55,54,55,55,56,57,60,65,71,76,78,80,
               79,81,80,78,76,73,70,68,66,63,61,58],
};

const MAINTENANCE_DATA = {
  labels: ["Completed","Overdue","Upcoming","Deferred"],
  values: [14, 2, 6, 1],
};
