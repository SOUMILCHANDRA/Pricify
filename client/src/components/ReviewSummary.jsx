import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ThumbsUp, ThumbsDown, Brain, Loader2 } from 'lucide-react';
import { API_BASE } from '../constants/api';

const SENTIMENT_STYLES = {
  Positive: 'bg-green-100 text-green-700',
  Negative: 'bg-red-100 text-red-700',
  Mixed:    'bg-yellow-100 text-yellow-700',
};

const ReviewSummary = ({ productId, platform }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_BASE}/api/product/${productId}/reviews/summary?platform=${platform}`)
      .then((r) => setSummary(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [productId, platform]);

  if (loading) return (
    <div className="flex items-center gap-2 text-slate-400 text-sm py-4">
      <Loader2 className="w-4 h-4 animate-spin" /> Analysing 100+ reviews with AI…
    </div>
  );

  if (!summary) return (
    <p className="text-slate-400 italic text-sm py-4">Review insights unavailable.</p>
  );

  const sentimentStyle = SENTIMENT_STYLES[summary.sentiment] ?? SENTIMENT_STYLES.Mixed;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-shopify p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-black font-[500] text-sm">
          <Brain className="w-4 h-4 text-black" />
          AI Review Insights
        </div>
        <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${sentimentStyle}`}>
          {summary.sentiment}
        </span>
      </div>

      {/* Pros / Cons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <div className="flex items-center gap-1 text-[12px] font-bold tracking-[0.72px] uppercase text-green-600 mb-2">
            <ThumbsUp className="w-3 h-3" /> Positives
          </div>
          <ul className="space-y-1.5">
            {summary.pros.map((pro, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-green-500 mt-0.5">•</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-1 text-[12px] font-bold tracking-[0.72px] uppercase text-red-500 mb-2">
            <ThumbsDown className="w-3 h-3" /> Negatives
          </div>
          <ul className="space-y-1.5">
            {summary.cons.map((con, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReviewSummary;
