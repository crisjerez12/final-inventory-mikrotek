
import React, { useState } from 'react';
import type { Item } from '../../../types.ts';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (newItem: Omit<Item, 'id'>) => void;
}

const AddItemModal: React.FC<AddItemModalProps> = ({ isOpen, onClose, onAddItem }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(price);
    const stockNum = stock ? parseInt(stock, 10) : 0;

    if (!name.trim()) {
      setError('Item name is required.');
      return;
    }
    if (isNaN(priceNum) || priceNum < 0) {
      setError('Please enter a valid price.');
      return;
    }
    if (isNaN(stockNum) || stockNum < 0) {
      setError('Please enter a valid stock quantity.');
      return;
    }

    onAddItem({ name, price: priceNum, stock: stockNum });
    // Reset form for next time
    setName('');
    setPrice('');
    setStock('');
    setError('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4">
      <div className="bg-background-default border-4 border-text-primary shadow-neo-lg w-full max-w-md">
        <header className="p-4 border-b-4 border-text-primary flex justify-between items-center">
          <h2 className="text-2xl font-black text-text-primary">Add New Item</h2>
          <button onClick={onClose} className="text-2xl font-black hover:text-red-500">&times;</button>
        </header>
        <form onSubmit={handleSubmit} noValidate>
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="itemName" className="block text-sm font-bold text-text-primary mb-1">Item Name</label>
                <input
                  id="itemName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                />
              </div>
              <div>
                <label htmlFor="itemPrice" className="block text-sm font-bold text-text-primary mb-1">Price</label>
                <input
                  id="itemPrice"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                />
              </div>
               <div>
                <label htmlFor="itemStock" className="block text-sm font-bold text-text-primary mb-1">Initial Stock (Optional)</label>
                <input
                  id="itemStock"
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="Defaults to 0"
                  min="0"
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                />
              </div>
              {error && <p className="text-red-600 text-sm bg-red-100 p-2 border border-red-600">{error}</p>}
            </div>
            <footer className="p-4 border-t-4 border-text-primary flex justify-end gap-4">
                 <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-gray-300">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary-main text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-primary-dark">Add Item</button>
            </footer>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;