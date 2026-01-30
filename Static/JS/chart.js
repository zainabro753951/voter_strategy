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
        position: "bottom",
        labels: {
          font: {
            size: 13,
          },
          boxWidth: 15,
          usePointStyle: true,
        },
        align: "start", // aligns labels at the start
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

// Meeting Participation Rate Chart is here
const barCTX = document.getElementById("barChart").getContext("2d");

const barChart = new Chart(barCTX, {
  type: "bar",
  data: {
    labels: ["HTML", "CSS", "JavaScript", "React"],
    datasets: [
      {
        label: "Skills Score",
        data: [70, 80, 90, 85],
        backgroundColor: [
          "#92278f",
          "#92278f",
          "#92278f",
          "#92278f",
          "#92278f",
        ],
        borderRadius: 5,
        barThickness: 20,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 20,
        bottom: 20,
      },
    },
    animation: {
      duration: 1200,
      easing: "easeOutBounce",
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => value + "%",
          font: {
            size: 11,
          },
        },
      },
      x: {
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw}%`,
        },
      },
    },
  },
});

// Constituency-wise Voter Distribution Chart

const constituencyChartCTX = document
  .getElementById("constituencyChart")
  .getContext("2d");

const constituencyChart = new Chart(constituencyChartCTX, {
  type: "bar",
  data: {
    labels: ["HTML", "CSS", "JavaScript", "React"],
    datasets: [
      {
        label: "Skills Score",
        data: [70, 80, 90, 85],
        backgroundColor: [
          "#92278f",
          "#92278f",
          "#92278f",
          "#92278f",
          "#92278f",
        ],
        borderRadius: 8,
        barThickness: 35,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 20,
        bottom: 20,
      },
    },
    animation: {
      duration: 1200,
      easing: "easeOutBounce",
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => value + "%",
          font: {
            size: 11,
          },
        },
      },
      x: {
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw}%`,
        },
      },
    },
  },
});

// Canvassing chart
const CanCtx = document.getElementById("CanChart").getContext("2d");
new Chart(CanCtx, {
  type: "bar",
  data: {
    labels: ["D1", "D2", "D3", "D4"],
    datasets: [
      {
        data: [25, 70, 60, 100],
        backgroundColor: "#92278f",
        borderRadius: 6,
        barThickness: 25,
      },
    ],
  },
  options: {
    indexAxis: "y",
    maintainAspectRatio: false,
    scales: {
      x: {
        min: 0,
        max: 100,
        ticks: {
          color: "#888",
          stepSize: 20,
        },
        grid: {
          drawBorder: false,
        },
      },
      y: {
        ticks: {
          color: "#888",
        },
        grid: {
          display: false,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
  },
});


