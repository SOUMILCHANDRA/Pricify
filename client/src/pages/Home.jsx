import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import ResultCard from '../components/ResultCard';
import CompareCard from '../components/CompareCard';
import { Radar, AlertCircle, Zap, Filter, ArrowUpDown, ChevronDown } from 'lucide-react';

const Home = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Filters & Sorting State
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('relevance');

  // Track flip logic
  const isResultsView = results !== null;

  useEffect(() => {
    document.body.style.backgroundColor = isResultsView ? '#fbfbf5' : '#000000';
    document.body.style.color = isResultsView ? '#000000' : '#ffffff';
  }, [isResultsView]);

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`http://localhost:5000/api/search?q=${encodeURIComponent(query)}`);
      setResults(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to fetch results. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredResults = useMemo(() => {
    if (!results) return null;

    const filterFunc = (item) => {
      const p = item.price?.value || item.price || 0;
      const r = item.rating || 0;
      
      if (minPrice && p < parseFloat(minPrice)) return false;
      if (maxPrice && p > parseFloat(maxPrice)) return false;
      if (r < minRating) return false;
      return true;
    };

    const sortFunc = (a, b) => {
      const pA = a.price?.value || a.price || 0;
      const pB = b.price?.value || b.price || 0;
      const rA = a.rating || 0;
      const rB = b.rating || 0;

      if (sortBy === 'price-low') return pA - pB;
      if (sortBy === 'price-high') return pB - pA;
      if (sortBy === 'rating') return rB - rA;
      return 0; // relevance (default)
    };

    return {
      matches: results.matches.filter(m => filterFunc(m.amazon) || filterFunc(m.flipkart)).sort((a, b) => sortFunc(a.amazon, b.amazon)),
      unmatchedAmazon: results.unmatchedAmazon.filter(filterFunc).sort(sortFunc),
      unmatchedFlipkart: results.unmatchedFlipkart.filter(filterFunc).sort(sortFunc)
    };
  }, [results, minPrice, maxPrice, minRating, sortBy]);

  return (
    <div className={`min-h-screen track-flip ${isResultsView ? 'bg-cream text-black' : 'bg-black text-white'}`}>
      {/* Cinematic Hero - Only visible when no results */}
      {!isResultsView && (
        <div className="relative h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden">
          {/* Mock Background Image - Editorial Style */}
          <div className="absolute inset-0 opacity-40 grayscale pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070" 
              alt="Merchant Storefront" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-white/60 text-[12px] font-medium tracking-[0.72px] uppercase mb-8">
              <Radar className="w-4 h-4" />
              Intelligence for Commerce
            </div>
            
            <h1 className="text-[70px] md:text-[96px] font-[330] leading-[1.0] tracking-[2.4px] mb-8 font-display">
              Pricify<span className="text-white/40">.</span>
            </h1>
            
            <p className="text-xl md:text-2xl font-[420] text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed">
              A cinematic price comparison engine built for the next generation of online shopping.
            </p>

            <div className="w-full max-w-2xl mx-auto">
              <SearchBar onSearch={handleSearch} isLoading={loading} variant="cinematic" />
            </div>
            
            <div className="mt-20 animate-bounce opacity-40">
              <ChevronDown className="w-8 h-8 mx-auto" />
            </div>
          </div>
        </div>
      )}

      {/* Transactional Track - Dashboard View */}
      {isResultsView && (
        <main className="container mx-auto px-6 py-12">
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl font-[330] mb-2 font-display">Pricify Hub</h2>
              <p className="text-slate-500 font-medium">Comparison analysis for your search.</p>
            </div>
            <div className="w-full md:w-auto max-w-md">
              <SearchBar onSearch={handleSearch} isLoading={loading} variant="transactional" />
            </div>
          </div>

          {/* Filters Bar - Shopify Inspired */}
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-shopify mb-12 flex flex-wrap items-center justify-between gap-8">
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2 text-slate-500 text-sm font-bold uppercase tracking-wider">
                <Filter className="w-4 h-4" /> Filters
              </div>
              <div className="flex items-center gap-3">
                <input 
                  type="number" 
                  placeholder="Min ₹" 
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-28 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-black transition-all"
                />
                <span className="text-slate-300">to</span>
                <input 
                  type="number" 
                  placeholder="Max ₹" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-28 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-black transition-all"
                />
              </div>
              <div className="h-6 w-[1px] bg-slate-200" />
              <select 
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-black font-medium"
              >
                <option value="0">All Ratings</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
              </select>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-500 text-sm font-bold uppercase tracking-wider">
                <ArrowUpDown className="w-4 h-4" /> Sort
              </div>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-black font-black text-black"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 mb-8 font-medium">
              <AlertCircle className="w-5 h-5" />
              <p>{error}</p>
            </div>
          )}

          {/* Results Grid */}
          {filteredResults && (
            <div className="space-y-20">
              {/* Matched Pairs - The Aloe Track */}
              {filteredResults.matches.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-8 rounded-full bg-aloe flex items-center justify-center">
                      <Zap className="w-4 h-4 text-black fill-current" />
                    </div>
                    <h2 className="text-2xl font-[500] font-display uppercase tracking-tight">Best Value Pairs</h2>
                  </div>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                    {filteredResults.matches.map((match, idx) => (
                      <CompareCard key={`match-${idx}`} match={match} />
                    ))}
                  </div>
                </div>
              )}

              {/* Individual Platform Tracks */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Amazon */}
                {filteredResults.unmatchedAmazon.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold mb-8 flex items-center gap-3 pb-2 border-b border-slate-200">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-4 grayscale opacity-60" />
                      <span className="text-slate-400 font-display">EXCLUSIVES</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {filteredResults.unmatchedAmazon.slice(0, 6).map((product, idx) => (
                        <ResultCard key={`amz-${idx}`} product={product} platform="amazon" />
                      ))}
                    </div>
                  </div>
                )}

                {/* Flipkart */}
                {filteredResults.unmatchedFlipkart.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold mb-8 flex items-center gap-3 pb-2 border-b border-slate-200">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Flipkart_logo.svg" alt="Flipkart" className="h-4 grayscale opacity-60" />
                      <span className="text-slate-400 font-display">EXCLUSIVES</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {filteredResults.unmatchedFlipkart.slice(0, 6).map((product, idx) => (
                        <ResultCard key={`fk-${idx}`} product={product} platform="flipkart" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {filteredResults.matches.length === 0 && filteredResults.unmatchedAmazon.length === 0 && filteredResults.unmatchedFlipkart.length === 0 && (
                <div className="text-center py-32">
                  <p className="text-slate-400 text-xl font-[420]">No products found matching your search.</p>
                  <button onClick={() => setResults(null)} className="mt-8 text-black font-bold underline underline-offset-4">Return to Search</button>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* Footer */}
      <footer className={`py-20 border-t ${isResultsView ? 'bg-white border-slate-200 text-slate-500' : 'bg-black border-white/10 text-white/40'}`}>
        <div className="container mx-auto px-6 text-center">
          <p className="text-[12px] font-medium tracking-[0.72px] uppercase mb-4">Pricify Commerce Engine</p>
          <p className="text-sm">© 2026 All Rights Reserved. Data may be delayed up to 2 hours.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
