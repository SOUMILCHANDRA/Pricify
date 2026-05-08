import React, { useState } from 'react';
import { Star, ExternalLink, ShoppingCart, Bell } from 'lucide-react';
import AlertModal from './AlertModal';

const ResultCard = ({ product, platform }) => {
  const [showAlert, setShowAlert] = useState(false);
  const isAmazon = platform === 'amazon';
  
  const logo = isAmazon 
    ? "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" 
    : "https://upload.wikimedia.org/wikipedia/commons/7/7a/Flipkart_logo.svg";

  return (
    <>
      <div className="card-transactional group flex flex-col h-full relative border-transparent hover:border-slate-300 transition-all duration-300">
        <button 
          onClick={() => setShowAlert(true)}
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center bg-slate-50 border border-slate-200 rounded-full text-slate-400 hover:text-black hover:border-black transition-all opacity-0 group-hover:opacity-100"
          title="Set price alert"
        >
          <Bell className="w-4 h-4" />
        </button>

        <div className="relative aspect-square overflow-hidden bg-white mb-6">
          <img 
            src={product.image || product.thumbnail} 
            alt={product.title} 
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
          />
        </div>
        
        <div className="flex flex-col flex-grow">
          <div className="flex items-center gap-2 mb-3">
            <img src={logo} alt={platform} className="h-3 opacity-40 grayscale" />
            <div className="h-3 w-[1px] bg-slate-200" />
            <div className="flex items-center text-yellow-500 font-black text-xs">
              <Star className="w-3 h-3 fill-current mr-1" />
              {product.rating || 'N/A'}
            </div>
          </div>

          <h3 className="text-black font-medium leading-tight line-clamp-2 mb-4 group-hover:text-zinc-700 transition-colors">
            {product.title}
          </h3>
          
          <div className="mt-auto">
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-2xl font-[500] text-black">
                ₹{product.price?.value?.toLocaleString('en-IN') || product.price?.toLocaleString('en-IN') || 'N/A'}
              </span>
              {product.mrp && (
                <span className="text-sm text-slate-400 line-through">₹{product.mrp.toLocaleString('en-IN')}</span>
              )}
            </div>
            
            <a 
              href={product.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="pill-button pill-button-primary w-full"
            >
              <ShoppingCart className="w-4 h-4" />
              Buy
              <ExternalLink className="w-3 h-3 opacity-40" />
            </a>
          </div>
        </div>
      </div>

      {showAlert && (
        <AlertModal 
          product={product} 
          platform={platform} 
          onClose={() => setShowAlert(false)} 
        />
      )}
    </>
  );
};

export default ResultCard;
