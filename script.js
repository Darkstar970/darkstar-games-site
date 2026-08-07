// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

// Rotating "telemetry" readout in the hero signal bar
const readout = document.getElementById("signalReadout");
if (readout && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const messages = [
    "SCANNING SECTOR 01",
    "7 TITLES IN ROSTER",
    "GODOT 4 // FLUTTER",
    "SIGNAL STRONG",
    "TRANSMISSION ACTIVE"
  ];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % messages.length;
    readout.textContent = messages[i];
  }, 3200);
}
