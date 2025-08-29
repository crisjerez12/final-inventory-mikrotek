
import React, { useState, useMemo } from 'react';
import type { Item } from '../../types.ts';
import Pagination from './Pagination.tsx';
import AddItemModal from './modals/AddItemModal.tsx';
import AddStockModal from './modals/AddStockModal.tsx';
import ReduceStockModal from './modals/ReduceStockModal.tsx';
import DeleteItemModal from './modals/DeleteItemModal.tsx';

interface ItemsTabProps {
  items: Item[];
  userRole: 'admin' | 'user' | null;
  onAddItem: (newItemData: Omit<Item, 'id'>) => void;
  onAddStock: (item: Item, quantity: number) => void;
  onReduceStock: (item: Item, quantity: number, details: { customerName: string; date: string; invoiceNumber: string }) => void;
  onDeleteItem: (itemId: number) => void;
}

type StockStatusFilter = 'all' | 'inStock' | 'outOfStock' | 'lowStock';
type ModalState = 
    | { type: 'addItem' }
    | { type: 'addStock', item: Item }
    | { type: 'reduceStock', item: Item }
    | { type: 'deleteItem', item: Item }
    | null;

const SearchIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);


const ItemsTab: React.FC<ItemsTabProps> = ({ items, userRole, onAddItem, onAddStock, onReduceStock, onDeleteItem }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [stockStatusFilter, setStockStatusFilter] = useState<StockStatusFilter>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [activeModal, setActiveModal] = useState<ModalState>(null);

    const filteredItems = useMemo(() => {
        return items.filter(item => {
            const searchMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
            let stockMatch = true;
            if (stockStatusFilter === 'inStock') stockMatch = item.stock > 0;
            if (stockStatusFilter === 'outOfStock') stockMatch = item.stock === 0;
            if (stockStatusFilter === 'lowStock') stockMatch = item.stock > 0 && item.stock < 10;
            return searchMatch && stockMatch;
        });
    }, [items, searchTerm, stockStatusFilter]);
    
    const ITEMS_PER_PAGE = 10;
    const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
    const paginatedItems = filteredItems.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const handlePageChange = (page: number) => {
        if (page > 0 && page <= totalPages) {
            setCurrentPage(page);
        }
    };
    
    const renderStockStatus = (stock: number) => {
        if (stock === 0) {
            return <span className="px-2 py-1 text-xs font-bold text-black bg-red-200 border border-red-800 rounded">OUT OF STOCK</span>;
        }
        if (stock < 10) {
            return <span className="px-2 py-1 text-xs font-bold text-black bg-yellow-200 border border-yellow-800 rounded">LOW STOCK</span>;
        }
        return <span className="px-2 py-1 text-xs font-bold text-black bg-green-200 border border-green-800 rounded">IN STOCK</span>;
    };

    return (
        <div className="animate-fade-in-up">
            <h1 className="text-3xl sm:text-4xl font-black text-text-primary mb-6">Items Management</h1>

            {/* Filter Section */}
            <div className="mb-6 p-4 border-2 border-text-primary bg-background-paper shadow-neo">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                    <div>
                        <label htmlFor="search" className="block text-sm font-bold text-text-primary mb-1">Search by Item Name</label>
                        <div className="relative">
                            <input
                                id="search"
                                type="text"
                                placeholder="e.g., Fertilizer"
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                                className="w-full p-2 pl-10 bg-background-default border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                            />
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                    <div>
                         <label className="block text-sm font-bold text-text-primary mb-1">Stock Status</label>
                        <div className="flex flex-wrap gap-2">
                            {(['all', 'inStock', 'lowStock', 'outOfStock'] as StockStatusFilter[]).map(status => (
                                <button
                                    key={status}
                                    onClick={() => { setStockStatusFilter(status); setCurrentPage(1); }}
                                    className={`px-3 py-1.5 text-sm font-bold border-2 border-text-primary transition-all ${stockStatusFilter === status ? 'bg-primary-dark text-text-primary' : 'bg-primary-main text-text-primary hover:bg-primary-dark hover:text-text-primary'}`}
                                >
                                    {status.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Header Controls */}
            {userRole === 'admin' && (
                <div className="mb-4">
                    <button 
                        onClick={() => setActiveModal({ type: 'addItem' })}
                        className="bg-primary-main text-text-primary font-bold py-2 px-4 border-2 border-text-primary shadow-neo-sm transition-all duration-150 ease-in-out hover:bg-primary-dark active:shadow-none active:transform active:translate-x-0.5 active:translate-y-0.5"
                    >
                        Add New Item
                    </button>
                </div>
            )}

            {/* Inventory Table */}
            <div className="overflow-x-auto border-2 border-text-primary">
                <table className="w-full min-w-[600px] text-left">
                    <thead className="bg-primary-main border-b-2 border-text-primary">
                        <tr>
                            <th className="p-3 font-black text-text-primary">Product Name</th>
                            <th className="p-3 font-black text-text-primary">Price</th>
                            <th className="p-3 font-black text-text-primary">Stock</th>
                            <th className="p-3 font-black text-text-primary">Status</th>
                            <th className="p-3 font-black text-text-primary">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-background-default">
                        {paginatedItems.length > 0 ? paginatedItems.map((item, index) => (
                            <tr key={item.id} className={`border-b border-text-primary/20 ${index % 2 === 0 ? 'bg-background-default' : 'bg-background-paper'} hover:bg-primary-main/50`}>
                                <td className="p-3 font-bold">{item.name}</td>
                                <td className="p-3">₱{item.price.toFixed(2)}</td>
                                <td className="p-3 font-mono font-bold text-lg">{item.stock}</td>
                                <td className="p-3">{renderStockStatus(item.stock)}</td>
                                <td className="p-3">
                                    <div className="flex flex-wrap gap-2">
                                        <button onClick={() => setActiveModal({type: 'addStock', item})} className="text-xs font-bold py-1 px-2 bg-blue-300 text-black border-2 border-black shadow-neo-sm hover:bg-blue-400 active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all">Add Stock</button>
                                        <button onClick={() => setActiveModal({type: 'reduceStock', item})} className="text-xs font-bold py-1 px-2 bg-yellow-300 text-black border-2 border-black shadow-neo-sm hover:bg-yellow-400 active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all">Reduce Stock</button>
                                        {userRole === 'admin' && (
                                             <button onClick={() => setActiveModal({type: 'deleteItem', item})} className="text-xs font-bold py-1 px-2 bg-red-500 text-white border-2 border-black shadow-neo-sm hover:bg-red-600 active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all">Delete</button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-text-primary">
                                    No items found. Try adjusting your filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-6">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>
            )}
            
            {/* Modals */}
            {activeModal?.type === 'addItem' && (
                <AddItemModal 
                    isOpen={true}
                    onClose={() => setActiveModal(null)}
                    onAddItem={(newItem) => {
                        onAddItem(newItem);
                        setActiveModal(null);
                    }}
                />
            )}
            {activeModal?.type === 'addStock' && (
                <AddStockModal
                    isOpen={true}
                    item={activeModal.item}
                    onClose={() => setActiveModal(null)}
                    onAddStock={(item, quantity) => {
                        onAddStock(item, quantity);
                        setActiveModal(null);
                    }}
                />
            )}
            {activeModal?.type === 'reduceStock' && (
                <ReduceStockModal
                    isOpen={true}
                    item={activeModal.item}
                    onClose={() => setActiveModal(null)}
                    onReduceStock={(item, quantity, details) => {
                        onReduceStock(item, quantity, details);
                        setActiveModal(null);
                    }}
                />
            )}
            {activeModal?.type === 'deleteItem' && (
                <DeleteItemModal
                    isOpen={true}
                    item={activeModal.item}
                    onClose={() => setActiveModal(null)}
                    onDelete={(itemId) => {
                        onDeleteItem(itemId);
                        setActiveModal(null);
                    }}
                />
            )}
        </div>
    );
};

export default ItemsTab;
