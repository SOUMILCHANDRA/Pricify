import React from 'react';
import { Award, Info, CheckCircle2 } from 'lucide-react';

const VerdictCard = ({ match }) => {
  const { amazon, flipkart } = match;

  const amzPrice  = amazon.price?.value  || amazon.price;
  const fkPrice   = flipkart.price?.value || flipkart.price;
  const amzRating = amazon.rating  || 4.0;
  const fkRating  = flipkart.rating || 4.0;

  // Weighted score: 50% price, 30% rating, 20% delivery (mock)
  const maxPrice     = Math.max(amzPrice, fkPrice);
  const amzPriceScore = ((maxPrice - amzPrice) / maxPrice) * 100 + 50;
  const fkPriceScore  = ((maxPrice - fkPrice)  / maxPrice) * 100 + 50;
  const amzTotal = amzPriceScore * 0.5 + (amzRating / 5) * 100 * 0.3 + 90 * 0.2;
  const fkTotal  = fkPriceScore  * 0.5 + (fkRating  / 5) * 100 * 0.3 + 80 * 0.2;

  const winner     = amzTotal > fkTotal ? 'Amazon' : 'Flipkart';
  const cheaperOn  = amzPrice < fkPrice ? 'Amazon' : 'Flipkart';
  const saving     = Math.abs(amzPrice - fkPrice).toLocaleString('en-IN');
  const betterRating = amzRating >= fkRating ? 'Amazon' : 'Flipkart';
  const reason = `₹${saving} cheaper on ${cheaperOn}${
    cheaperOn === betterRating ? ' with better/equal ratings' : ''
  }`;
  const winnerScore = Math.round(Math.max(amzTotal, fkTotal));

  return (
    <div className="relative bg-white rounded-xl border border-slate-200 shadow-shopify p-6 overflow-hidden">
      {/* Decorative watermark */}
      <Award className="absolute -top-2 -right-2 w-24 h-24 text-[#c1fbd4] opacity-40" />

      <div className="relative z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 text-[12px] font-bold tracking-[0.72px] uppercase text-slate-400 mb-4">
          <Award className="w-4 h-4 text-black" />
          Smart Verdict
        </div>

        {/* Winner */}
        <h3 className="text-3xl font-[330] text-black mb-1">
          Best Buy: <span className="font-[500]">{winner}</span>
        </h3>

        <p className="text-slate-500 text-sm mb-6 flex items-start gap-2">
          <Info className="w-4 h-4 mt-0.5 shrink-0" />
          {reason}
        </p>

        {/* Score bar */}
        <div className="flex items-center gap-3 text-sm text-slate-700 font-medium mb-2">
          <CheckCircle2 className="w-4 h-4 text-green-500" />
          Weighted score: {winnerScore}/100
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="h-full rounded-full bg-black transition-all duration-1000"
            style={{ width: `${winnerScore}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default VerdictCard;
