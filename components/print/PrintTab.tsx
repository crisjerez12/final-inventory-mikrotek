
import React, { useState } from 'react';
import type { Item, Transaction } from '../../types';
import Pagination from '../items/Pagination.tsx';

// This is necessary because the jspdf library is loaded from a CDN
declare global {
  interface Window {
    jspdf: any;
  }
}

interface PrintTabProps {
  items: Item[];
  transactions: Transaction[];
}

type ReportType = 'stock' | 'transactions';

const PrintTab: React.FC<PrintTabProps> = ({ items, transactions }) => {
  const [reportType, setReportType] = useState<ReportType | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>((new Date().getMonth() + 1).toString());
  const [selectedYear, setSelectedYear] = useState<string>(new Date().getFullYear().toString());
  
  const [previewData, setPreviewData] = useState<any[] | null>(null);
  const [previewTitle, setPreviewTitle] = useState('');
  const [previewHeaders, setPreviewHeaders] = useState<string[]>([]);
  const [previewBody, setPreviewBody] = useState<string[][]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const handleGeneratePreview = () => {
    if (!reportType) return;

    setCurrentPage(1); // Reset page on new report generation

    if (reportType === 'stock') {
      const title = 'Inventory Stock List';
      const headers = ['Product Name', 'Quantity in Stock'];
      const body = items.map(item => [item.name, item.stock.toString()]);
      
      setPreviewTitle(title);
      setPreviewHeaders(headers);
      setPreviewBody(body);
      setPreviewData(items); // Set raw data for PDF export
    }

    if (reportType === 'transactions') {
      const monthName = new Date(parseInt(selectedYear), parseInt(selectedMonth) - 1).toLocaleString('default', { month: 'long' });
      const title = `Transactions for ${monthName} ${selectedYear}`;
      const headers = ['Date', 'Item Name', 'Qty', 'Customer', 'Invoice #'];

      const filteredTransactions = transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return (
          transactionDate.getMonth() + 1 === parseInt(selectedMonth) &&
          transactionDate.getFullYear() === parseInt(selectedYear)
        );
      });
      
      const body = filteredTransactions.map(t => [t.date, t.itemName, t.quantity.toString(), t.customerName, t.invoiceNumber || 'N/A']);

      setPreviewTitle(title);
      setPreviewHeaders(headers);
      setPreviewBody(body);
      setPreviewData(filteredTransactions);
    }
  };
  
  const handleExportPdf = () => {
      if (!previewData || !window.jspdf) {
          alert("Please generate a preview first, or wait for the PDF library to load.");
          return;
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const fileName = `${previewTitle.toLowerCase().replace(/\s/g, '_')}_${Date.now()}.pdf`;

      (doc as any).autoTable({
          head: [previewHeaders],
          body: previewBody, // Use the full, unpaginated body for the PDF
          theme: 'grid', // Use a clean, black and white theme
          startY: 30, // Start table lower to make space for the new header
          didDrawPage: (data: any) => {
            // Main Header
            doc.setFontSize(18);
            doc.setTextColor(40); // Dark gray
            doc.setFont('helvetica', 'bold');
            doc.text('Mikrotek Inventory System', data.settings.margin.left, 15);

            // Sub-header (Report Title and Date)
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            doc.text(previewTitle, data.settings.margin.left, 22);
            doc.text(`Generated on: ${new Date().toLocaleDateString()}`, doc.internal.pageSize.getWidth() - data.settings.margin.right, 22, { align: 'right' });
          }
      });
      
      doc.save(fileName);
  };


  return (
    <div className="animate-fade-in-up">
      <h1 className="text-3xl sm:text-4xl font-black text-text-primary mb-6">Print Reports</h1>
      
      {/* Options Panel */}
      <div className="mb-6 p-4 border-2 border-text-primary bg-background-paper shadow-neo">
        <h2 className="text-xl font-bold text-text-primary mb-4">Report Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Report Type Selection */}
            <div className="space-y-2">
                <p className="font-bold text-text-primary">1. Select Report Type:</p>
                <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="reportType" value="stock" checked={reportType === 'stock'} onChange={() => { setReportType('stock'); setPreviewData(null); }} className="form-radio h-5 w-5 text-primary-dark focus:ring-primary-dark"/>
                        <span className="font-bold">Stock List</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="reportType" value="transactions" checked={reportType === 'transactions'} onChange={() => { setReportType('transactions'); setPreviewData(null); }} className="form-radio h-5 w-5 text-primary-dark focus:ring-primary-dark"/>
                        <span className="font-bold">Transactions</span>
                    </label>
                </div>
            </div>

            {/* Transaction Filters */}
            {reportType === 'transactions' && (
                <div className="space-y-2">
                    <p className="font-bold text-text-primary">2. Select Month and Year:</p>
                    <div className="flex gap-2">
                         <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="p-2 bg-background-default border-2 border-text-primary">
                            {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                                <option key={month} value={month}>{new Date(0, month-1).toLocaleString('default', {month: 'long'})}</option>
                            ))}
                        </select>
                        <input 
                            type="number"
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                            max={new Date().getFullYear()}
                            className="p-2 w-24 bg-background-default border-2 border-text-primary"
                        />
                    </div>
                </div>
            )}
        </div>
        <div className="mt-6">
             <button
                onClick={handleGeneratePreview}
                disabled={!reportType}
                className="bg-primary-main text-text-primary font-bold py-2 px-4 border-2 border-text-primary shadow-neo-sm transition-all hover:bg-primary-dark disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
                Generate Preview
            </button>
        </div>
      </div>
      
      {/* Preview Screen */}
      {previewData && (() => {
        const ITEMS_PER_PAGE = 10;
        const totalPages = Math.ceil(previewBody.length / ITEMS_PER_PAGE);
        const paginatedBody = previewBody.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

        return (
          <div className="p-4 border-2 border-text-primary bg-background-default shadow-neo">
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-text-primary">{previewTitle}</h2>
              <button
                  onClick={handleExportPdf}
                  className="bg-gray-200 text-text-primary font-bold py-2 px-4 border-2 border-text-primary shadow-neo-sm transition-all hover:bg-gray-300 self-start sm:self-center"
              >
                  Export as PDF
              </button>
            </div>
            <div className="overflow-x-auto border-2 border-text-primary">
              <table className="w-full min-w-[400px]">
                <thead className="bg-primary-main">
                  <tr>{previewHeaders.map(h => <th key={h} className="p-3 text-left font-black">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {paginatedBody.length > 0 ? paginatedBody.map((row, rowIndex) => (
                      <tr key={rowIndex} className={`border-b border-text-primary/20 ${rowIndex % 2 === 0 ? 'bg-background-default' : 'bg-background-paper'}`}>
                          {row.map((cell, cellIndex) => <td key={cellIndex} className="p-3">{cell}</td>)}
                      </tr>
                  )) : (
                      <tr><td colSpan={previewHeaders.length} className="p-8 text-center">No data found for this selection.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            {totalPages > 1 && (
                <div className="mt-6">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>
            )}
          </div>
        )
      })()}
    </div>
  );
};

export default PrintTab;
