import React, { useState } from 'react';
import { ExternalLink, ShoppingCart, TrendingDown, BadgeCheck, AlertTriangle, ChevronDown, ChevronUp, BarChart3, Bell } from 'lucide-react';
import PriceChart from './PriceChart';
import ReviewSummary from './ReviewSummary';
import VerdictCard from './VerdictCard';
import AlertModal from './AlertModal';

const CompareCard = ({ match }) => {
  const [expanded, setExpanded] = useState(false);
  const [alertProduct, setAlertProduct] = useState(null);
  const { amazon, flipkart, confidence, matchStatus } = match;
  
  const amzPrice = amazon.price?.value || amazon.price;
  const fkPrice = flipkart.price?.value || flipkart.price;
  
  const cheaperSide = amzPrice < fkPrice ? 'amazon' : 'flipkart';
  const priceDiff = Math.abs(amzPrice - fkPrice);

  const StatusBadge = () => {
    if (matchStatus === 'confirmed match') {
      return (
        <div className="flex items-center gap-1 text-green-400 text-xs font-bold uppercase tracking-wider bg-green-500/10 px-2 py-1 rounded-md border border-green-500/20">
          <BadgeCheck className="w-3 h-3" /> Confirmed Match {confidence}%
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold uppercase tracking-wider bg-yellow-500/10 px-2 py-1 rounded-md border border-yellow-500/20">
        <AlertTriangle className="w-3 h-3" /> Possible Match {confidence}%
      </div>
    );
  };

  const ProductSide = ({ product, platform, isCheaper }) => {
    const isAmazon = platform === 'amazon';
    return (
      <div className={`flex-1 p-4 flex flex-col ${isCheaper ? 'bg-green-500/5 ring-1 ring-green-500/20' : ''}`}>
        <div className="flex items-center justify-between mb-4">
          <img 
            src={isAmazon 
              ? "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" 
              : "https://upload.wikimedia.org/wikipedia/commons/7/7a/Flipkart_logo.svg"} 
            alt={platform} 
            className="h-4"
          />
          {isCheaper && (
            <div className="flex items-center gap-1 text-green-400 text-[10px] font-black uppercase">
              <TrendingDown className="w-3 h-3" /> Best Price
            </div>
          )}
        </div>

        <div className="aspect-square bg-white rounded-xl p-3 mb-4 overflow-hidden">
          <img 
            src={product.image || product.thumbnail} 
            alt={product.title} 
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>

        <h4 className="text-sm font-medium text-slate-300 line-clamp-2 mb-3 min-h-[40px]">
          {product.title}
        </h4>

        <div className="mt-auto">
          <div className="flex flex-col mb-4">
            <span className={`text-2xl font-black ${isCheaper ? 'text-green-400' : 'text-white'}`}>
              ₹{(isAmazon ? amzPrice : fkPrice).toLocaleString('en-IN')}
            </span>
            {product.mrp && (
              <span className="text-xs text-slate-500 line-through">MRP: ₹{product.mrp.toLocaleString('en-IN')}</span>
            )}
          </div>

          <div className="flex gap-2">
            <a 
              href={product.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex-grow py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all active:scale-95 ${
                isAmazon 
                  ? 'bg-amazon hover:bg-[#FFB000] text-black' 
                  : 'bg-flipkart hover:bg-[#1E62D0] text-white'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              Buy
            </a>
            <button 
              onClick={() => setAlertProduct({ product, platform })}
              className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
              title="Set price alert"
            >
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="glass-card rounded-3xl overflow-hidden border-slate-700/50 hover:border-slate-500 transition-all duration-500">
        <div className="bg-slate-800/50 px-4 py-3 flex items-center justify-between border-b border-slate-700/50">
          <StatusBadge />
          {priceDiff > 0 && (
            <span className="text-green-400 text-xs font-bold bg-green-400/10 px-2 py-1 rounded-md">
              Save ₹{priceDiff.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        
        <div className="flex divide-x divide-slate-700/50">
          <ProductSide product={amazon} platform="amazon" isCheaper={cheaperSide === 'amazon'} />
          <ProductSide product={flipkart} platform="flipkart" isCheaper={cheaperSide === 'flipkart'} />
        </div>

        <button 
          onClick={() => setExpanded(!expanded)}
          className="w-full py-3 bg-slate-800/30 hover:bg-slate-800/50 text-slate-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors border-t border-slate-700/50"
        >
          {expanded ? (
            <><ChevronUp className="w-4 h-4" /> HIDE DETAILS</>
          ) : (
            <><BarChart3 className="w-4 h-4" /> VIEW PRICE HISTORY & AI INSIGHTS <ChevronDown className="w-4 h-4" /></>
          )}
        </button>

        {expanded && (
          <div className="p-6 bg-slate-900/50 space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <VerdictCard match={match} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Price Tracking</h5>
                <PriceChart productId={amazon.asin} platform="amazon" title="Amazon" />
                <PriceChart productId={flipkart.id} platform="flipkart" title="Flipkart" />
              </div>
              
              <div className="space-y-4">
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Review Intelligence</h5>
                <ReviewSummary productId={amazon.asin} platform="amazon" />
              </div>
            </div>
          </div>
        )}
      </div>

      {alertProduct && (
        <AlertModal 
          product={alertProduct.product} 
          platform={alertProduct.platform} 
          onClose={() => setAlertProduct(null)} 
        />
      )}
    </>
  );
};

export default CompareCard;
