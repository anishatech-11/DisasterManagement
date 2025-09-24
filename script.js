function showAlert() {
  const alerts = [
    "⚠ Earthquake warning in North India. Stay alert!",
    "🌊 Flood alert near Punjab rivers.",
    "🔥 Fire safety drill scheduled tomorrow.",
    "✅ No current active alerts."
  ];
  const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
  document.getElementById("alert-box").innerText = randomAlert;
}

function startDrill() {
  const outcomes = [
    "✅ You safely evacuated the building!",
    "⚠ You forgot to cover your head. Try again!",
    "🔥 You stayed calm and followed instructions perfectly.",
    "🚨 You panicked and delayed evacuation."
  ];
  const result = outcomes[Math.floor(Math.random() * outcomes.length)];
  document.getElementById("drill-result").innerText = result;
}

// Documentation content
const docs = {
  earthquake: {
    title: "Earthquake Safety",
    text: "🔹 Drop, Cover, and Hold On.\n🔹 Stay indoors until shaking stops.\n🔹 Keep away from windows and heavy objects.\n🔹 If outside, move to open ground."
  },
  flood: {
    title: "Flood Preparedness",
    text: "🔹 Move to higher ground immediately.\n🔹 Avoid walking or driving in floodwaters.\n🔹 Store clean water and emergency supplies.\n🔹 Stay tuned to official alerts."
  },
  fire: {
    title: "Fire Safety",
    text: "🔹 Stay calm and evacuate quickly.\n🔹 Use stairs, not elevators.\n🔹 If trapped, block smoke with wet cloth.\n🔹 Stop, Drop, and Roll if clothes catch fire."
  },
  cyclone: {
    title: "Cyclone Response",
    text: "🔹 Stay indoors, away from windows.\n🔹 Keep an emergency kit ready.\n🔹 Disconnect electrical appliances.\n🔹 Follow evacuation orders when issued."
  }
};

// Open documentation
function openDoc(type) {
  document.getElementById("doc-title").innerText = docs[type].title;
  document.getElementById("doc-text").innerText = docs[type].text;
  document.getElementById("docModal").style.display = "block";
}

// Close documentation
function closeDoc() {
  document.getElementById("docModal").style.display = "none";
}

// Close modal if click outside content
window.onclick = function(event) {
  const modal = document.getElementById("docModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
}