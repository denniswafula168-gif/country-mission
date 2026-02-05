// ===============================
// COUNTRY MISSION – DAY 9 (FIXED)
// ANIMATION + PHOTOS + HIGHLIGHT
// ===============================

// Create map
const map = L.map("map").setView([0.0236, 37.9062], 6);

// Map tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// Journey data
const journey = [
  {
    name: "Nairobi",
    coords: [-1.286389, 36.817223],
    message: "Leaving the capital.",
    image: "assets/nairobi.jpg"
  },
  {
    name: "Isiolo",
    coords: [0.3524, 37.5822],
    message: "Roads fade away.",
    image: "assets/isiolo.jpg"
  },
  {
    name: "Wajir",
    coords: [1.7471, 40.0573],
    message: "Drought reality.",
    image: "assets/wajir.jpg"
  },
  {
    name: "Mandera",
    coords: [3.9366, 41.8670],
    message: "Heat and silence.",
    image: "assets/mandera.jpg"
  }
];

// Draw route
L.polyline(journey.map(j => j.coords), {
  color: "red",
  weight: 4
}).addTo(map);

// Animation state
let index = 0;
let intervalId = null;
let speed = 2500;
let highlight = null;

// Create moving marker
const mover = L.marker(journey[0].coords).addTo(map);

// Initial popup
mover.bindPopup(`
  <b>${journey[0].name}</b><br>
  ${journey[0].message}<br><br>
  <img src="${journey[0].image}" width="200">
`).openPopup();

// Move function (THIS ACTUALLY MOVES)
function move() {
  index++;

  if (index >= journey.length) {
    pause();
    return;
  }

  const stop = journey[index];

  // Move marker
  mover.setLatLng(stop.coords);

  // Update popup
  mover.setPopupContent(`
    <b>${stop.name}</b><br>
    ${stop.message}<br><br>
    <img src="${stop.image}" width="200">
  `).openPopup();

  // Pan map
  map.panTo(stop.coords);

  // Remove previous highlight
  if (highlight) {
    map.removeLayer(highlight);
  }

  // Add new highlight
  highlight = L.circle(stop.coords, {
    radius: 50000,
    color: "orange",
    fillColor: "orange",
    fillOpacity: 0.3
  }).addTo(map);
}

// Controls
function play() {
  if (intervalId !== null) return;
  intervalId = setInterval(move, speed);
}

function pause() {
  clearInterval(intervalId);
  intervalId = null;
}

// Hook buttons
document.getElementById("play").onclick = play;
document.getElementById("pause").onclick = pause;

// Speed selector
document.getElementById("speed").onchange = e => {
  speed = Number(e.target.value);
  if (intervalId !== null) {
    pause();
    play();
  }
};








