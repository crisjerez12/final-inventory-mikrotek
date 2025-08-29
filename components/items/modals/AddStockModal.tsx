
import React, { useState } from 'react';
import type { Item } from '../../../types.ts';

interface AddStockModalProps {
  isOpen: boolean;
  item: Item;
  onClose: () => void;
  onAddStock: (item: Item, quantity: number) => void;
}

const AddStockModal: React.FC<AddStockModalProps> = ({ isOpen, item, onClose, onAddStock }) => {
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyNum = parseInt(quantity, 10);

    if (isNaN(qtyNum) || qtyNum <= 0) {
      setError('Please enter a valid quantity greater than 0.');
      return;
    }

    onAddStock(item, qtyNum);
    setQuantity('');
    setError('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4">
      <div className="bg-background-default border-4 border-text-primary shadow-neo-lg w-full max-w-md">
        <header className="p-4 border-b-4 border-text-primary flex justify-between items-center">
          <h2 className="text-2xl font-black text-text-primary">Add Stock</h2>
          <button onClick={onClose} className="text-2xl font-black hover:text-red-500">&times;</button>
        </header>
        <form onSubmit={handleSubmit} noValidate>
            <div className="p-6 space-y-4">
              <p>Adding stock for: <span className="font-bold">{item.name}</span></p>
              <p>Current stock: <span className="font-mono font-bold">{item.stock}</span></p>
              <div>
                <label htmlFor="addQuantity" className="block text-sm font-bold text-text-primary mb-1">Quantity to Add</label>
                <input
                  id="addQuantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 50"
                  min="1"
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                  autoFocus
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

export default AddStockModal;