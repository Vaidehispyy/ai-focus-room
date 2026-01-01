const modes = {
  deep: { idle: 10, tabs: 1 },
  flow: { idle: 20, tabs: 3 },
  calm: { idle: 30, tabs: 5 }
};

function classifyDistraction(data, mode) {
  let score = 0;
  if (data.idleTime > modes[mode].idle) score += 2;
  if (data.tabSwitches > modes[mode].tabs) score += 2;
  if (data.keystrokes < 30) score++;
  if (data.mouseMoves < 20) score++;

  if (score <= 2) return "HIGH";
  if (score <= 4) return "MEDIUM";
  return "LOW";
}

function calculateFocusScore(d) {
  let s = 100;
  s -= d.idleTime * 1.5;
  s -= d.tabSwitches * 10;
  s -= Math.max(0, 50 - d.keystrokes);
  s -= Math.max(0, 40 - d.mouseMoves);
  return Math.max(0, Math.min(100, Math.round(s)));
}

function setMood(level) {
  const glow = {
    HIGH: "rgba(0,255,200,0.25)",
    MEDIUM: "rgba(255,200,100,0.25)",
    LOW: "rgba(255,80,80,0.25)"
  };
  document.documentElement.style.setProperty("--glow", glow[level]);
}
