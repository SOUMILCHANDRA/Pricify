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
import { API_BASE } from '../constants/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const PLATFORM_COLOR = {
  amazon: { border: '#FF9900', bg: 'rgba(255,153,0,0.08)' },
  flipkart: { border: '#2874F0', bg: 'rgba(40,116,240,0.08)' },
};

const PriceChart = ({ productId, platform, title }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_BASE}/api/product/${productId}/history?platform=${platform}`)
      .then((r) => setHistory(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [productId, platform]);

  const { border, bg } = PLATFORM_COLOR[platform] ?? PLATFORM_COLOR.amazon;

  const data = {
    labels: history.map((h) => new Date(h.timestamp).toLocaleDateString('en-IN')),
    datasets: [
      {
        label: `${title} Price`,
        data: history.map((h) => h.price),
        borderColor: border,
        backgroundColor: bg,
        fill: true,
        tension: 0.4,
        pointRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: `${title} — Price History`,
        color: '#71717a',
        font: { size: 12, weight: '500' },
        padding: { bottom: 12 },
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: {
          color: '#71717a',
          callback: (v) => `₹${v.toLocaleString('en-IN')}`,
        },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#71717a' },
      },
    },
  };

  if (loading) return (
    <div className="h-48 flex items-center justify-center text-slate-400 text-sm animate-pulse">
      Loading chart…
    </div>
  );

  if (history.length === 0) return (
    <div className="h-48 flex items-center justify-center text-slate-400 italic text-sm">
      Not enough data to show history yet.
    </div>
  );

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 shadow-shopify p-4">
      <Line data={data} options={options} />
    </div>
  );
};

export default PriceChart;
