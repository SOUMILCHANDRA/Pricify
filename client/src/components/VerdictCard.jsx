import React from 'react';
import { Award, Info, CheckCircle2 } from 'lucide-react';

const VerdictCard = ({ match }) => {
  const { amazon, flipkart } = match;
  
  const amzPrice = amazon.price?.value || amazon.price;
  const fkPrice = flipkart.price?.value || flipkart.price;
  const amzRating = amazon.rating || 4.0;
  const fkRating = flipkart.rating || 4.0;
  
  // Calculate Scores (0-100)
  // Price Score: Lower is better (normalized against max)
  const maxPrice = Math.max(amzPrice, fkPrice);
  const amzPriceScore = ((maxPrice - amzPrice) / maxPrice) * 100 + 50; // Offset to give base score
  const fkPriceScore = ((maxPrice - fkPrice) / maxPrice) * 100 + 50;
  
  // Rating Score: Higher is better
  const amzRatingScore = (amzRating / 5) * 100;
  const fkRatingScore = (fkRating / 5) * 100;
  
  // Final Weighted Score
  const amzTotal = (amzPriceScore * 0.5) + (amzRatingScore * 0.3) + (90 * 0.2); // 90 is mock delivery
  const fkTotal = (fkPriceScore * 0.5) + (fkRatingScore * 0.3) + (80 * 0.2); // 80 is mock delivery

  const winner = amzTotal > fkTotal ? 'Amazon' : 'Flipkart';
  const reason = amzPrice < fkPrice 
    ? `₹${(fkPrice - amzPrice).toLocaleString('en-IN')} cheaper on Amazon ${amzRating >= fkRating ? 'with better/equal ratings' : ''}`
    : `₹${(amzPrice - fkPrice).toLocaleString('en-IN')} cheaper on Flipkart ${fkRating >= amzRating ? 'with better/equal ratings' : ''}`;

  return (
    <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
        <Award className="w-24 h-24" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-sm mb-4">
          <Award className="w-5 h-5" /> SMART VERDICT
        </div>
        
        <h3 className="text-2xl font-black mb-2">
          Best Buy: <span className="text-blue-400">{winner}</span>
        </h3>
        
        <p className="text-slate-300 text-sm mb-6 flex items-center gap-2">
          <Info className="w-4 h-4 text-slate-500" />
          {reason}
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-green-400 font-medium">
            <CheckCircle2 className="w-4 h-4" /> Weighted score: {Math.round(Math.max(amzTotal, fkTotal))}/100
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-blue-500 h-full rounded-full transition-all duration-1000" 
              style={{ width: `${Math.max(amzTotal, fkTotal)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerdictCard;
