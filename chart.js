const ctx = document.getElementById("focusChart").getContext("2d");
const focusData = [];
const labels = [];

const focusChart = new Chart(ctx, {
  type: "line",
  data: {
    labels,
    datasets: [{
      label: "Focus",
      data: focusData,
      borderColor: "white",
      tension: 0.4
    }]
  },
  options: {
    scales: {
      y: { min: 0, max: 100 }
    }
  }
});

function updateChart(score) {
  labels.push(new Date().toLocaleTimeString([], {minute:"2-digit"}));
  focusData.push(score);
  if (focusData.length > 10) {
    focusData.shift();
    labels.shift();
  }
  focusChart.update();
}
