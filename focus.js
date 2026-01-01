let ks=0, mm=0, ts=0, idle=0;
let last = Date.now();
let history = [];

document.addEventListener("keydown",()=>{ks++;last=Date.now()});
document.addEventListener("mousemove",()=>{mm++;last=Date.now()});
document.addEventListener("visibilitychange",()=>{if(document.hidden)ts++});

setInterval(()=>idle=Math.floor((Date.now()-last)/1000),1000);

setInterval(()=>{
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
},1000);

setInterval(()=>{
  const mode = document.getElementById("mode").value;
  const data = { idleTime:idle, keystrokes:ks, mouseMoves:mm, tabSwitches:ts };
  const focus = calculateFocusScore(data);
  const level = classifyDistraction(data, mode);

  history.push(focus);
  if (history.length >= 3) {
    const trend = history.slice(-3).reduce((a,b)=>a+b)/3;
    if (trend < 50) document.getElementById("breath").style.opacity = 0.6;
    else document.getElementById("breath").style.opacity = 0;
  }

  setMood(level);
  setQuote(level);
  updateChart(focus);

  ks=mm=ts=0;
},60000);
