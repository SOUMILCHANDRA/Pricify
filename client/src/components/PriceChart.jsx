import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const PriceChart = ({ productId, platform, title }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/product/${productId}/history?platform=${platform}`);
        setHistory(response.data);
      } catch (err) {
        console.error('Failed to fetch price history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [productId, platform]);

  const data = {
    labels: history.map(h => new Date(h.timestamp).toLocaleDateString()),
    datasets: [
      {
        label: `${platform === 'amazon' ? 'Amazon' : 'Flipkart'} Price`,
        data: history.map(h => h.price),
        borderColor: platform === 'amazon' ? '#FF9900' : '#2874F0',
        backgroundColor: platform === 'amazon' ? 'rgba(255, 153, 0, 0.1)' : 'rgba(40, 116, 240, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: `${title} - Price History`,
        color: '#94a3b8',
      },
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#64748b',
          callback: (value) => `₹${value.toLocaleString('en-IN')}`,
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#64748b',
        },
      },
    },
  };

  if (loading) return <div className="h-48 flex items-center justify-center text-slate-500">Loading chart...</div>;
  if (history.length === 0) return <div className="h-48 flex items-center justify-center text-slate-500 italic text-sm">Not enough data to show history.</div>;

  return (
    <div className="w-full bg-slate-900/30 p-4 rounded-2xl border border-slate-700/50 mt-4">
      <Line data={data} options={options} />
    </div>
  );
};

export default PriceChart;
