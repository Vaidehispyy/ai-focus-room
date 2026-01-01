const quoteMap = {
  LOW: [
    "Slow down. You're safe here.",
    "Even a pause is progress."
  ],
  MEDIUM: [
    "Refocus gently.",
    "You're almost back in flow."
  ],
  HIGH: [
    "You're doing beautifully.",
    "Stay with this rhythm."
  ]
};

function setQuote(level) {
  const q = quoteMap[level];
  document.getElementById("quote").textContent =
    q[Math.floor(Math.random() * q.length)];
}
