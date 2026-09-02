import React from 'react';
import { FileDown, FileSpreadsheet } from 'lucide-react';

interface ExportButtonsProps {
  onExportPdf: () => void;
  onExportExcel: () => void;
  className?: string;
}

const ExportButtons: React.FC<ExportButtonsProps> = ({
  onExportPdf,
  onExportExcel,
  className = ''
}) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        onClick={onExportPdf}
        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium shadow-sm"
      >
        <FileDown className="w-4 h-4" />
        <span className="hidden sm:inline">Export PDF</span>
      </button>
      <button
        onClick={onExportExcel}
        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium shadow-sm"
      >
        <FileSpreadsheet className="w-4 h-4" />
        <span className="hidden sm:inline">Export Excel</span>
      </button>
    </div>
  );
};

export default ExportButtons;
