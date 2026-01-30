// votter chart
const ctx = document.getElementById("voterChart").getContext("2d");

new Chart(ctx, {
  type: "line",
  data: {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Wave Data",
        data: [20, 40, 15, 50, 30, 100, 35, 80, 50, 90, 20, 50],
        borderColor: "#92278f",
        backgroundColor: "#92278f",
        tension: 0.4, // smoothness of curve
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    layout: {
      padding: 5, // you can also use { top, bottom, left, right }
    },
    animation: {
      duration: 1000,
      easing: "easeInOutQuart",
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
    elements: {
      line: {
        tension: 0.4,
      },
      point: {
        radius: 4,
        backgroundColor: "#3b82f6",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
      x: {
        ticks: {
          autoSkip: false,
        },
      },
    },
  },
});

// Sms Tracking chart
const smsCtx = document.getElementById("smsChart").getContext("2d");

new Chart(smsCtx, {
  type: "pie",
  data: {
    labels: ["Delivered ", "Responded ", "Failed"],
    datasets: [
      {
        data: [250, 4000, 4750],
        backgroundColor: ["#92278f", "#72e3a2", "#be1e2d"],
        borderColor: ["#92278f", "#72e3a2", "#be1e2d"],
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        labels: {
          font: {
            size: 13,
          },
          boxWidth: 15,
          usePointStyle: true,
        },
        align: "center", // aligns labels at the start
      },
      datalabels: {
        formatter: (value, context) => {
          return `${value.toLocaleString()}`;
        },
        color: "#000",
        font: {
          size: 12,
          weight: "bold",
        },
        backgroundColor: "#fff",
        borderRadius: 9999,
        padding: 6,
        anchor: "end",
        align: "start",
        offset: 0,
      },
    },
  },
  plugins: [ChartDataLabels],
});

// Constituency-wise Voter Distribution Chart

const ConCTX = document.getElementById("barChart").getContext("2d");

new Chart(ConCTX, {
  type: "bar",
  data: {
    labels: ["Youth drive", "Youth drive", "Youth drive", "Youth drive"],
    datasets: [
      {
        label: "Participation",
        data: [120, 115, 100, 105],
        backgroundColor: ["#8e44ad", "#76e2b3", "#a0cfdc", "#bb75b8"],
        borderRadius: 10, // Rounded bars
        borderSkipped: false,
      },
    ],
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
        max: 200,
        ticks: {
          stepSize: 50,
        },
      },
    },
    plugins: {
      legend: {
        display: false, // hide the label box
      },
    },
  },
});

// Canavasing Courgage

const coverageChartCTX = document
  .getElementById("coverageChart")
  .getContext("2d");

new Chart(coverageChartCTX, {
  type: "bar",
  data: {
    labels: ["Block A", "Block B", "Block C", "Block D"],
    datasets: [
      {
        label: "Homes Canvassed",
        data: [1700, 1200, 1850, 1800],
        backgroundColor: "#8e44ad", // dark purple
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: "Homes not reached",
        data: [1400, 650, 1200, 1200],
        backgroundColor: "#d8a7dd", // light purple
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 2000,
        ticks: {
          stepSize: 500,
        },
      },
    },
    plugins: {
      legend: {
        display: false, // Hide built-in legend
      },
    },
  },
});

// Data Accross chart

const dataAccroosCTX = document.getElementById("dataAccroos").getContext("2d");

new Chart(dataAccroosCTX, {
  type: "bar",
  maintainAspectRatio: false,
  data: {
    labels: ["2013", "2018", "2023"],
    datasets: [
      {
        label: "Home Visited",
        data: [200, 190, 170],
        backgroundColor: "rgb(34 197 94)", // green-400
      },
      {
        label: "Voter Responses",
        data: [120, 100, 115],
        backgroundColor: "rgb(252 165 165)", // red-300
      },
      {
        label: "Forms submitted",
        data: [70, 45, 70],
        backgroundColor: "rgb(250 204 21)", // yellow-400
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false, // Hum custom legend use kar rahe hain
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
});
