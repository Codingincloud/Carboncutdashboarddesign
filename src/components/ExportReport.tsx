import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Download, FileText, FileSpreadsheet, Printer } from 'lucide-react';
import { toast } from 'sonner';

interface ExportReportProps {
  footprintData: any;
  totalEmissions: number;
}

export function ExportReport({ footprintData, totalEmissions }: ExportReportProps) {
  const { theme } = useTheme();

  const generateCSV = () => {
    const headers = ['Category', 'Value', 'Emissions (kg CO₂)'];
    const rows = [
      ['Car Travel', `${footprintData.transport.carKm} km`, (footprintData.transport.carKm * 0.2).toFixed(2)],
      ['Public Transport', `${footprintData.transport.publicTransportKm} km`, (footprintData.transport.publicTransportKm * 0.05).toFixed(2)],
      ['Food Type', footprintData.food || 'Not specified', 
        ({ 'meat-heavy': 7, 'vegetarian': 3, 'vegan': 1, '': 0 }[footprintData.food] || 0).toString()],
      ['Home Energy', footprintData.homeEnergy || 'Not specified',
        ({ 'low': 3, 'medium': 6, 'high': 12, '': 0 }[footprintData.homeEnergy] || 0).toString()],
      ['Total', '', totalEmissions.toFixed(2)],
    ];

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `carbon-footprint-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('CSV exported!', {
      description: 'Your carbon footprint report has been downloaded.',
    });
  };

  const generatePDF = () => {
    // In a real implementation, you would use a library like jsPDF or html2canvas
    toast.info('PDF Generation', {
      description: 'PDF export feature will be available in the full version. Use CSV export for now.',
    });
  };

  const printReport = () => {
    window.print();
    toast.success('Printing...', {
      description: 'Print dialog opened.',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-6 rounded-2xl border backdrop-blur-xl ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-emerald-500/20'
          : 'bg-gradient-to-br from-white to-gray-50 border-emerald-200'
      }`}
    >
      <div className="flex items-center gap-2 mb-4">
        <Download className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
        <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Export Report
        </h3>
      </div>

      <p className={`text-sm mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
        Download your carbon footprint analysis in various formats
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generateCSV}
          disabled={totalEmissions === 0}
          className={`p-4 rounded-xl border transition-all ${
            totalEmissions === 0
              ? 'opacity-50 cursor-not-allowed'
              : theme === 'dark'
                ? 'bg-gray-800 border-gray-700 hover:border-emerald-500/50'
                : 'bg-white border-gray-200 hover:border-emerald-300'
          }`}
        >
          <FileSpreadsheet className={`w-8 h-8 mx-auto mb-2 ${
            theme === 'dark' ? 'text-green-400' : 'text-green-600'
          }`} />
          <p className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Export CSV
          </p>
          <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
            Spreadsheet format
          </p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generatePDF}
          disabled={totalEmissions === 0}
          className={`p-4 rounded-xl border transition-all ${
            totalEmissions === 0
              ? 'opacity-50 cursor-not-allowed'
              : theme === 'dark'
                ? 'bg-gray-800 border-gray-700 hover:border-emerald-500/50'
                : 'bg-white border-gray-200 hover:border-emerald-300'
          }`}
        >
          <FileText className={`w-8 h-8 mx-auto mb-2 ${
            theme === 'dark' ? 'text-red-400' : 'text-red-600'
          }`} />
          <p className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Export PDF
          </p>
          <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
            Professional report
          </p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={printReport}
          disabled={totalEmissions === 0}
          className={`p-4 rounded-xl border transition-all ${
            totalEmissions === 0
              ? 'opacity-50 cursor-not-allowed'
              : theme === 'dark'
                ? 'bg-gray-800 border-gray-700 hover:border-emerald-500/50'
                : 'bg-white border-gray-200 hover:border-emerald-300'
          }`}
        >
          <Printer className={`w-8 h-8 mx-auto mb-2 ${
            theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
          }`} />
          <p className={`text-sm font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Print
          </p>
          <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
            Print document
          </p>
        </motion.button>
      </div>

      {totalEmissions === 0 && (
        <p className={`text-xs text-center mt-4 ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
        }`}>
          Calculate your footprint first to export reports
        </p>
      )}
    </motion.div>
  );
}
