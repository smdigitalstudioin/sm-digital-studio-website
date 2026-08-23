import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, ArrowRight, MessageSquare } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center pt-28 pb-20 bg-slate-50 text-slate-900 px-4">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
        <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider border border-blue-200 font-mono">
          // ERROR 404
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 font-heading">
          Page Not Found
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          The requested studio resource or portfolio page could not be located. It may have been moved or updated.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md shadow-blue-500/20"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <a
            href="https://wa.me/916385205126?text=Hi%20SM%20DIGITAL%20STUDIO%2C%20I%20encountered%20a%20missing%20page."
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp Studio</span>
          </a>
        </div>
      </div>
    </div>
  );
};
