import React, { useState } from 'react';
import axios from 'axios';
import { Bell, X, CheckCircle, Loader2 } from 'lucide-react';

const AlertModal = ({ product, platform, onClose }) => {
  const [email, setEmail] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const currentPrice = product.price?.value || product.price;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axios.post('http://localhost:5000/api/alerts', {
        email,
        asin_or_id: platform === 'amazon' ? product.asin : product.id,
        productName: product.title,
        platform,
        targetPrice: parseFloat(targetPrice),
        currentPrice: parseFloat(currentPrice)
      });
      setSuccess(true);
      setTimeout(onClose, 3000);
    } catch (err) {
      setError('Failed to set alert. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>

        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Alert Set!</h3>
            <p className="text-slate-400">We'll email you at {email} when the price drops below ₹{targetPrice}.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 text-blue-400 font-bold text-sm mb-6 uppercase tracking-wider">
              <Bell className="w-5 h-5" /> Set Price Alert
            </div>
            
            <h3 className="text-xl font-bold mb-6 line-clamp-2">{product.title}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Your Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-white outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Target Price (Current: ₹{currentPrice.toLocaleString('en-IN')})</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                  <input 
                    type="number" 
                    required
                    placeholder="Enter target price"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-700 focus:border-blue-500 rounded-xl pl-8 pr-4 py-3 text-white outline-none transition-all"
                  />
                </div>
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Activate Tracker'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AlertModal;
