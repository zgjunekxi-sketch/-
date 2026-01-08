
import React from 'react';
import { ExtractedData } from '../types';
import { FileSpreadsheet, Download } from 'lucide-react';

interface DataTableProps {
  data: ExtractedData;
  onDownload: () => void;
}

const DataTable: React.FC<DataTableProps> = ({ data, onDownload }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <FileSpreadsheet className="w-5 h-5 text-green-600" />
          Extracted Preview
        </h2>
        <button
          onClick={onDownload}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium"
        >
          <Download className="w-4 h-4" />
          Download XLSX
        </button>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {data.headers.map((header, i) => (
                <th key={i} className="px-4 py-3 text-xs font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.rows.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                {data.headers.map((header, j) => (
                  <td key={j} className="px-4 py-3 text-sm text-slate-700 whitespace-nowrap">
                    {String(row[header] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {data.rows.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          No data extracted. Try a clearer image.
        </div>
      )}
    </div>
  );
};

export default DataTable;
