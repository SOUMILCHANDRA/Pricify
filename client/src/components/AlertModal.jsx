import React, { useState } from 'react';
import axios from 'axios';
import { Bell, X, CheckCircle } from 'lucide-react';
import Button from './Button';
import { API_BASE } from '../constants/api';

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
      await axios.post(`${API_BASE}/api/alerts`, {
        email,
        asin_or_id: platform === 'amazon' ? product.asin : product.id,
        productName: product.title,
        platform,
        targetPrice: parseFloat(targetPrice),
        currentPrice: parseFloat(currentPrice),
      });
      setSuccess(true);
      setTimeout(onClose, 3000);
    } catch {
      setError('Failed to set alert. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl p-8 shadow-2xl relative border border-slate-200">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-[#c1fbd4] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-2xl font-[500] text-black mb-2">Alert Set!</h3>
            <p className="text-slate-500 text-sm">
              We'll email <strong>{email}</strong> when the price drops below{' '}
              <strong>₹{parseFloat(targetPrice).toLocaleString('en-IN')}</strong>.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-[12px] font-medium tracking-[0.72px] uppercase text-slate-500 mb-6">
              <Bell className="w-4 h-4" /> Price Alert
            </div>

            <h3 className="text-xl font-[500] text-black mb-6 line-clamp-2 leading-snug">
              {product.title}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-[12px] font-medium tracking-[0.72px] uppercase text-slate-400 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-black rounded-xl px-4 py-3 text-black outline-none transition-all"
                />
              </div>

              {/* Target Price */}
              <div>
                <label className="block text-[12px] font-medium tracking-[0.72px] uppercase text-slate-400 mb-2">
                  Target Price (Current: ₹{currentPrice?.toLocaleString('en-IN')})
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">₹</span>
                  <input
                    type="number"
                    required
                    placeholder="Enter target price"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-black rounded-xl pl-8 pr-4 py-3 text-black outline-none transition-all"
                  />
                </div>
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="w-full py-4"
              >
                Activate Tracker
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AlertModal;
