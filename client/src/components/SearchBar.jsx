import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, isLoading, variant = 'cinematic' }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  if (variant === 'cinematic') {
    return (
      <form onSubmit={handleSubmit} className="relative group max-w-2xl mx-auto">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for any product..."
          className="w-full bg-black/40 backdrop-blur-xl border-2 border-white/20 rounded-full px-8 py-5 pr-16 text-xl text-white outline-none focus:border-white transition-all placeholder:text-white/30 font-[420]"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-6 h-6" />}
        </button>
      </form>
    );
  }

  // Transactional Variant
  return (
    <form onSubmit={handleSubmit} className="relative group">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for any product..."
        className="w-full bg-white border border-slate-200 rounded-xl px-5 py-3.5 pr-14 text-black outline-none focus:border-black shadow-sm transition-all placeholder:text-slate-400 font-medium"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black text-white rounded-lg hover:bg-zinc-800 active:scale-95 transition-all disabled:opacity-50"
      >
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-5 h-5" />}
      </button>
    </form>
  );
};

export default SearchBar;
