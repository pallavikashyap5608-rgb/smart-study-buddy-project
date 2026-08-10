import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import "./StudyChart.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function StudyChart({ tasks }) {
  const days = {
    Mon: 0,
    Tue: 0,
    Wed: 0,
    Thu: 0,
    Fri: 0,
    Sat: 0,
    Sun: 0,
  };

  tasks.forEach((task) => {
    if (task.completed) {
      let day = "Mon";

      if (task.completedDate) {
        day = new Date(task.completedDate).toLocaleDateString("en-US", {
          weekday: "short",
        });
      }

      if (days[day] !== undefined) {
        days[day]++;
      }
    }
  });

  const data = {
    labels: Object.keys(days),
    datasets: [
      {
        label: "Completed Tasks",
        data: Object.values(days),
        backgroundColor: "#2563eb",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
      },
      title: {
        display: true,
        text: "📊 Weekly Study Progress",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div className="study-chart">
      <Bar data={data} options={options} />
    </div>
  );
}

export default StudyChart;