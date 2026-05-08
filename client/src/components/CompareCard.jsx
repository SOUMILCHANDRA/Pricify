import React, { useState } from 'react';
import {
  ExternalLink,
  ShoppingCart,
  TrendingDown,
  BadgeCheck,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  BarChart3,
  Bell,
} from 'lucide-react';
import PriceChart from './PriceChart';
import ReviewSummary from './ReviewSummary';
import VerdictCard from './VerdictCard';
import AlertModal from './AlertModal';
import Button from './Button';
import PlatformLogo from './PlatformLogo';

/* ─── Status badge ─────────────────────────────────────────────── */
const StatusBadge = ({ matchStatus, confidence }) => {
  const isConfirmed = matchStatus === 'confirmed match';
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
      isConfirmed
        ? 'bg-green-100 text-green-700'
        : 'bg-yellow-100 text-yellow-700'
    }`}>
      {isConfirmed ? <BadgeCheck className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
      {isConfirmed ? 'Confirmed' : 'Possible'} Match — {confidence}%
    </div>
  );
};

/* ─── One platform column ───────────────────────────────────────── */
const ProductSide = ({ product, platform, isCheaper, price, onAlert }) => (
  <div className={`flex-1 p-5 flex flex-col ${isCheaper ? 'bg-[#c1fbd4]/20' : ''}`}>
    {/* Platform + best-price badge */}
    <div className="flex items-center justify-between mb-4">
      <PlatformLogo platform={platform} />
      {isCheaper && (
        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
          <TrendingDown className="w-3 h-3" /> Best Price
        </span>
      )}
    </div>

    {/* Image */}
    <div className="aspect-square bg-white rounded-xl p-3 mb-4 border border-slate-100 overflow-hidden">
      <img
        src={product.image || product.thumbnail}
        alt={product.title}
        className="w-full h-full object-contain mix-blend-multiply"
      />
    </div>

    {/* Title */}
    <h4 className="text-sm font-medium text-slate-800 line-clamp-2 mb-3 min-h-[40px]">
      {product.title}
    </h4>

    {/* Price + CTA */}
    <div className="mt-auto">
      <div className="mb-4">
        <span className={`text-2xl font-[500] ${isCheaper ? 'text-green-700' : 'text-black'}`}>
          ₹{price?.toLocaleString('en-IN')}
        </span>
        {product.mrp && (
          <span className="ml-2 text-xs text-slate-400 line-through">
            ₹{product.mrp.toLocaleString('en-IN')}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 rounded-full py-2.5 flex items-center justify-center gap-2 text-sm font-bold transition-all active:scale-95 ${
            platform === 'amazon'
              ? 'bg-[#FF9900] hover:bg-[#FFB000] text-black'
              : 'bg-[#2874F0] hover:bg-[#1E62D0] text-white'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          Buy
          <ExternalLink className="w-3 h-3 opacity-60" />
        </a>
        <button
          onClick={onAlert}
          className="w-10 flex items-center justify-center rounded-full border border-slate-200 hover:border-black text-slate-400 hover:text-black transition-all"
          title="Set price alert"
        >
          <Bell className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

/* ─── Main CompareCard ──────────────────────────────────────────── */
const CompareCard = ({ match }) => {
  const [expanded, setExpanded] = useState(false);
  const [alertProduct, setAlertProduct] = useState(null);
  const { amazon, flipkart, confidence, matchStatus } = match;

  const amzPrice  = amazon.price?.value  || amazon.price;
  const fkPrice   = flipkart.price?.value || flipkart.price;
  const cheaperSide = amzPrice < fkPrice ? 'amazon' : 'flipkart';
  const saving      = Math.abs(amzPrice - fkPrice);

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-shopify overflow-hidden hover:shadow-xl transition-shadow duration-500">
        {/* Header bar */}
        <div className="px-5 py-3 flex items-center justify-between border-b border-slate-100 bg-slate-50/50">
          <StatusBadge matchStatus={matchStatus} confidence={confidence} />
          {saving > 0 && (
            <span className="text-[11px] font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full">
              Save ₹{saving.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Two columns */}
        <div className="flex divide-x divide-slate-100">
          <ProductSide
            product={amazon}
            platform="amazon"
            isCheaper={cheaperSide === 'amazon'}
            price={amzPrice}
            onAlert={() => setAlertProduct({ product: amazon, platform: 'amazon' })}
          />
          <ProductSide
            product={flipkart}
            platform="flipkart"
            isCheaper={cheaperSide === 'flipkart'}
            price={fkPrice}
            onAlert={() => setAlertProduct({ product: flipkart, platform: 'flipkart' })}
          />
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full py-3 flex items-center justify-center gap-2 text-[12px] font-bold uppercase tracking-wider text-slate-500 hover:text-black border-t border-slate-100 hover:bg-slate-50 transition-all"
        >
          {expanded ? (
            <><ChevronUp className="w-4 h-4" /> Hide Details</>
          ) : (
            <><BarChart3 className="w-4 h-4" /> Price History & AI Insights <ChevronDown className="w-4 h-4" /></>
          )}
        </button>

        {/* Expanded analytics panel */}
        {expanded && (
          <div className="p-6 bg-[#fbfbf5] border-t border-slate-100 space-y-6">
            <VerdictCard match={match} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <p className="text-[12px] font-bold tracking-[0.72px] uppercase text-slate-400">
                  Price Tracking
                </p>
                <PriceChart productId={amazon.asin}  platform="amazon"   title="Amazon" />
                <PriceChart productId={flipkart.id}   platform="flipkart" title="Flipkart" />
              </div>

              <div className="space-y-4">
                <p className="text-[12px] font-bold tracking-[0.72px] uppercase text-slate-400">
                  Review Intelligence
                </p>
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
