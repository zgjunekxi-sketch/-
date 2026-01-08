
import React from 'react';
import { Table, FileSpreadsheet } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Table className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Image2Table <span className="text-blue-600">Pro</span></h1>
            <p className="text-xs text-slate-500 font-medium">AI-Powered Data Extraction</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
           <span className="hidden sm:inline-flex items-center text-sm font-medium text-slate-600">
             Powered by Gemini 3
           </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
