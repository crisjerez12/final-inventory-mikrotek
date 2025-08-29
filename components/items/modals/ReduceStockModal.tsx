
import React, { useState } from 'react';
import type { Item } from '../../../types.ts';

interface ReduceStockDetails {
    customerName: string;
    date: string;
    invoiceNumber: string;
}

interface ReduceStockModalProps {
  isOpen: boolean;
  item: Item;
  onClose: () => void;
  onReduceStock: (item: Item, quantity: number, details: ReduceStockDetails) => void;
}

const ReduceStockModal: React.FC<ReduceStockModalProps> = ({ isOpen, item, onClose, onReduceStock }) => {
  const [quantity, setQuantity] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [error, setError] = useState('');
  
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyNum = parseInt(quantity, 10);

    if (isNaN(qtyNum) || qtyNum <= 0) {
      setError('Please enter a valid quantity greater than 0.');
      return;
    }
    if (qtyNum > item.stock) {
        setError(`Quantity cannot be greater than current stock (${item.stock}).`);
        return;
    }
    if (!customerName.trim()) {
        setError('Customer name is required.');
        return;
    }
    if (!date) {
        setError('Date is required.');
        return;
    }

    onReduceStock(item, qtyNum, { customerName, date, invoiceNumber });
    setQuantity('');
    setError('');
    setCustomerName('');
    setInvoiceNumber('');
    setDate(today);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4">
      <div className="bg-background-default border-4 border-text-primary shadow-neo-lg w-full max-w-md">
        <header className="p-4 border-b-4 border-text-primary flex justify-between items-center">
          <h2 className="text-2xl font-black text-text-primary">Reduce Stock</h2>
          <button onClick={onClose} className="text-2xl font-black hover:text-red-500">&times;</button>
        </header>
        <form onSubmit={handleSubmit} noValidate>
            <div className="p-6 space-y-4">
              <p>Reducing stock for: <span className="font-bold">{item.name}</span></p>
              <p>Current stock: <span className="font-mono font-bold">{item.stock}</span></p>
              
              <div>
                <label htmlFor="reduceQuantity" className="block text-sm font-bold text-text-primary mb-1">Quantity to Reduce</label>
                <input
                  id="reduceQuantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 5"
                  min="1"
                  max={item.stock}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                  autoFocus
                />
              </div>
               <div>
                <label htmlFor="customerName" className="block text-sm font-bold text-text-primary mb-1">Customer Name</label>
                <input
                  id="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                />
              </div>
               <div>
                <label htmlFor="invoiceNumber" className="block text-sm font-bold text-text-primary mb-1">Invoice Number (Optional)</label>
                <input
                  id="invoiceNumber"
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                />
              </div>
               <div>
                <label htmlFor="date" className="block text-sm font-bold text-text-primary mb-1">Date</label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  max={today}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                />
              </div>

              {error && <p className="text-red-600 text-sm bg-red-100 p-2 border border-red-600">{error}</p>}
            </div>
            <footer className="p-4 border-t-4 border-text-primary flex justify-end gap-4">
                 <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-gray-300">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary-main text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-primary-dark">Submit</button>
            </footer>
        </form>
      </div>
    </div>
  );
};

export default ReduceStockModal;