// FloodGuard AI - Simple Demo Data and Helpers
// NOTE: All values are simulated demo data (not live sensor data).

var STATIONS = [
  { id:"KOS-001", name:"Chatara Station",    river:"Koshi River",      district:"Sunsari",   province:"Koshi",        lat:26.824, lng:87.155, level:5.8, warning:5.5, danger:6.8,  rain:86,  trend:"rising",  status:"online",      updated:"2026-12-22 14:20" },
  { id:"NAR-002", name:"Narayanghat Station", river:"Narayani River",  district:"Chitwan",   province:"Bagmati",      lat:27.703, lng:84.430, level:7.9, warning:8.0, danger:9.5,  rain:64,  trend:"steady",  status:"online",      updated:"2026-12-22 14:18" },
  { id:"BAG-003", name:"Bagmati Watchpoint",  river:"Bagmati River",   district:"Kathmandu", province:"Bagmati",      lat:27.673, lng:85.350, level:3.2, warning:3.5, danger:4.5,  rain:42,  trend:"falling", status:"online",      updated:"2026-12-22 14:15" },
  { id:"KAN-004", name:"Karnali Barrage",     river:"Karnali River",   district:"Kailali",   province:"Sudurpashchim",lat:28.642, lng:81.283, level:9.8, warning:9.0, danger:10.5, rain:118, trend:"rising",  status:"online",      updated:"2026-12-22 14:22" },
  { id:"RAP-005", name:"Kusum Station",       river:"West Rapti River",district:"Banke",     province:"Lumbini",      lat:28.017, lng:82.120, level:5.1, warning:5.0, danger:6.2,  rain:71,  trend:"rising",  status:"maintenance", updated:"2026-12-22 12:40" },
  { id:"BAB-006", name:"Chepang Station",     river:"Babai River",     district:"Bardiya",   province:"Lumbini",      lat:28.350, lng:81.720, level:4.0, warning:4.8, danger:6.0,  rain:35,  trend:"steady",  status:"online",      updated:"2026-12-22 14:10" },
  { id:"KAM-007", name:"Mainachuli Station",  river:"Kankai River",    district:"Jhapa",     province:"Koshi",        lat:26.640, lng:87.880, level:3.9, warning:3.8, danger:4.8,  rain:57,  trend:"rising",  status:"offline",     updated:"2026-12-22 11:55" },
  { id:"TIN-008", name:"Tinkune Station",     river:"Bishnumati River",district:"Kathmandu", province:"Bagmati",      lat:27.735, lng:85.315, level:1.8, warning:2.4, danger:3.2,  rain:28,  trend:"steady",  status:"online",      updated:"2026-12-22 14:12" }
];

var ALERTS = [
  { id:"AL-1024", title:"High flood risk near Karnali Barrage", location:"Kailali, Sudurpashchim", river:"Karnali River", severity:"High", time:"2026-12-22 14:05", status:"Active", message:"River level is above warning threshold and rising with sustained rainfall upstream. Communities in low-lying areas should stay alert.", action:"Prepare evacuation kits and avoid river banks." },
  { id:"AL-1023", title:"Moderate flood watch for West Rapti", location:"Banke, Lumbini", river:"West Rapti River", severity:"Moderate", time:"2026-12-22 13:40", status:"Monitoring", message:"Water level is near warning mark. Continued rainfall may increase risk over the next 12 hours.", action:"Monitor local notices and secure livestock." },
  { id:"AL-1022", title:"Koshi River levels elevated at Chatara", location:"Sunsari, Koshi", river:"Koshi River", severity:"Moderate", time:"2026-12-22 12:55", status:"Active", message:"Rising trend observed after overnight rainfall. Embankment-side settlements should remain cautious.", action:"Keep emergency contacts ready." },
  { id:"AL-1019", title:"Bagmati urban drainage watch", location:"Kathmandu, Bagmati", river:"Bagmati River", severity:"Low", time:"2026-12-22 09:10", status:"Cleared", message:"Localized rainfall may cause minor waterlogging in low areas. No river overflow expected at this time.", action:"Avoid clogged crossings during heavy rain." }
];

function getRisk(station) {
  var ratio = station.level / station.danger;
  if (station.trend === "rising") ratio += 0.05;
  if (station.trend === "falling") ratio -= 0.03;
  if (ratio >= 1 || station.level >= station.danger) return "Critical";
  if (ratio >= 0.9 || station.level >= station.warning) return "High";
  if (ratio >= 0.75) return "Moderate";
  return "Low";
}

function riskClass(level) {
  return "risk risk-" + level.toLowerCase();
}

function riskColor(level) {
  if (level === "Low") return "#34d399";
  if (level === "Moderate") return "#facc15";
  if (level === "High") return "#fb923c";
  return "#f87171";
}

// Mobile menu toggle
function setupMenu() {
  var btn = document.getElementById("menuBtn");
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("overlay");
  if (!btn || !sidebar) return;
  function close() { sidebar.classList.remove("open"); if (overlay) overlay.classList.remove("show"); }
  function open() { sidebar.classList.add("open"); if (overlay) overlay.classList.add("show"); }
  btn.addEventListener("click", function () { sidebar.classList.contains("open") ? close() : open(); });
  if (overlay) overlay.addEventListener("click", close);
  sidebar.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
}

document.addEventListener("DOMContentLoaded", setupMenu);
