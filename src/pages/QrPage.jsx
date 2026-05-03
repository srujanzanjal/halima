import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

const QrPage = () => {
  const tables = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen p-6 md:p-12 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Crown className="w-12 h-12 text-gold-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gold-gradient-text tracking-wide">
            Halima Hotel
          </h1>
          <p className="text-ivory-200 text-lg">Table QR Code Generator</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {tables.map((table) => (
            <motion.div
              key={table}
              whileHover={{ y: -5 }}
              className="premium-card p-8 flex flex-col items-center text-center relative group"
            >
              {/* Premium corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-500/50 rounded-tl-2xl"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-500/50 rounded-tr-2xl"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold-500/50 rounded-bl-2xl"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-500/50 rounded-br-2xl"></div>

              <Crown className="w-8 h-8 text-gold-600 mb-6 opacity-80" />
              
              <h2 className="text-2xl font-serif text-ivory-100 mb-2">Table {table}</h2>
              <p className="text-sm text-gold-400 uppercase tracking-widest mb-8">
                Scan to Order
              </p>

              <Link to={`/menu?table=${table}`} className="w-full">
                <div className="bg-white p-4 rounded-xl mb-6 shadow-[0_0_15px_rgba(212,175,55,0.2)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-shadow">
                  <QrCode className="w-full h-auto text-black-900" />
                </div>
              </Link>
              
              <p className="text-xs text-ivory-200 font-mono opacity-60">
                /menu?table={table}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QrPage;
