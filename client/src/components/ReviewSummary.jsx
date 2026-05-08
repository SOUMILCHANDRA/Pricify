import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ThumbsUp, ThumbsDown, Brain, Loader2 } from 'lucide-react';

const ReviewSummary = ({ productId, platform }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/product/${productId}/reviews/summary?platform=${platform}`);
        setSummary(response.data);
      } catch (err) {
        console.error('Failed to fetch review summary', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, [productId, platform]);

  if (loading) return (
    <div className="flex items-center gap-2 text-slate-500 text-sm mt-4">
      <Loader2 className="w-4 h-4 animate-spin" /> Analyzing 100+ reviews with AI...
    </div>
  );

  if (!summary) return null;

  return (
    <div className="mt-6 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
          <Brain className="w-4 h-4" /> AI REVIEW INSIGHTS
        </div>
        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
          summary.sentiment === 'Positive' ? 'bg-green-500/20 text-green-400' :
          summary.sentiment === 'Negative' ? 'bg-red-500/20 text-red-400' :
          'bg-yellow-500/20 text-yellow-400'
        }`}>
          {summary.sentiment} SENTIMENT
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center gap-1 text-green-400 text-xs font-bold mb-2">
            <ThumbsUp className="w-3 h-3" /> POSITIVES
          </div>
          <ul className="space-y-1">
            {summary.pros.map((pro, i) => (
              <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span> {pro}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-1 text-red-400 text-xs font-bold mb-2">
            <ThumbsDown className="w-3 h-3" /> NEGATIVES
          </div>
          <ul className="space-y-1">
            {summary.cons.map((con, i) => (
              <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span> {con}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReviewSummary;
