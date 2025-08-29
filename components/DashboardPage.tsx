import React, { useState } from "react";
import Logo from "./icons/Logo.tsx";
import RealTimeClock from "./RealTimeClock.tsx";
import ItemsTab from "./items/ItemsTab.tsx";
import PrintTab from "./print/PrintTab.tsx";
import AccountsTab from "./accounts/AccountsTab.tsx";
import type { Item, Transaction, User } from "../types.ts";

const initialItems: Item[] = [
  { id: 1, name: "Micro-Boost Fertilizer", price: 25.99, stock: 150 },
  { id: 2, name: "Root-Growth Enhancer", price: 19.5, stock: 80 },
  { id: 3, name: "Organic Pest Control Spray", price: 15.0, stock: 200 },
  { id: 4, name: "Premium Soil Mix (25L)", price: 30.0, stock: 0 },
  { id: 5, name: "Hydroponic Nutrient A", price: 22.75, stock: 9 },
  { id: 6, name: "Hydroponic Nutrient B", price: 22.75, stock: 60 },
  { id: 7, name: "Neem Oil (1L)", price: 18.0, stock: 120 },
  { id: 8, name: "Perlite Soil Additive", price: 12.25, stock: 300 },
  { id: 9, name: "Vermiculite Soil Additive", price: 12.25, stock: 250 },
  { id: 10, name: "pH Up Solution", price: 9.99, stock: 75 },
  { id: 11, name: "pH Down Solution", price: 9.99, stock: 75 },
  { id: 12, name: "Growth Tent (4x4ft)", price: 150.0, stock: 15 },
  { id: 13, name: "LED Grow Light (Full Spectrum)", price: 120.5, stock: 25 },
  { id: 14, name: "Digital pH Meter", price: 28.0, stock: 40 },
  { id: 15, name: "TDS Meter", price: 24.0, stock: 40 },
];

const initialTransactions: Transaction[] = [
  {
    id: 1,
    itemId: 3,
    itemName: "Organic Pest Control Spray",
    quantity: 2,
    customerName: "John Doe",
    date: "2023-10-28",
    invoiceNumber: "INV-001",
  },
  {
    id: 2,
    itemId: 1,
    itemName: "Micro-Boost Fertilizer",
    quantity: 5,
    customerName: "Jane Smith",
    date: "2023-10-28",
    invoiceNumber: "INV-002",
  },
  {
    id: 3,
    itemId: 5,
    itemName: "Hydroponic Nutrient A",
    quantity: 1,
    customerName: "Green Gardens Co.",
    date: "2023-10-27",
    invoiceNumber: "INV-003",
  },
  {
    id: 4,
    itemId: 6,
    itemName: "Hydroponic Nutrient B",
    quantity: 1,
    customerName: "Green Gardens Co.",
    date: "2023-10-27",
    invoiceNumber: "INV-003",
  },
  {
    id: 5,
    itemId: 4,
    itemName: "Premium Soil Mix (25L)",
    quantity: 10,
    customerName: "Landscapers Inc.",
    date: "2023-09-15",
    invoiceNumber: "INV-004",
  },
];

interface DashboardPageProps {
  currentUser: User;
  users: User[];
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
  onDeleteUser: (userId: number) => void;
  onAddUser: (user: { username: string; password: string }) => void;
  showToast: (toast: { message: string; visible: boolean }) => void;
}

type Tab = "overview" | "items" | "print" | "accounts";

// Icon Components
const OverviewIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5"
    />
  </svg>
);
const ItemsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
    />
  </svg>
);
const PrintIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5z"
    />
  </svg>
);
const AccountsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
    />
  </svg>
);

// Overview Card Icons
const InventoryIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5"
    />
  </svg>
);
const TransactionIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const StockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.03 1.125 0 1.131.094 1.976 1.057 1.976 2.192V7.5M8.25 7.5h7.5M8.25 7.5v9c0 1.135.845 2.098 1.976 2.192.373.03.748.03 1.125 0 1.131.094 1.976-1.057-1.976-2.192V7.5"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);
const OutOfStockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
    />
  </svg>
);

const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18 18.72a9.094 9.094 0 00-12 0m12 0a9.094 9.094 0 01-12 0m12 0v-4.5m-12 4.5v-4.5m12-6a6 6 0 11-12 0 6 6 0 0112 0z"
    />
  </svg>
);

const DashboardPage: React.FC<DashboardPageProps> = ({
  currentUser,
  users,
  onLogout,
  onUpdateUser,
  onDeleteUser,
  onAddUser,
  showToast,
}) => {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const handleAddItem = (newItemData: Omit<Item, "id">) => {
    setItems((prevItems) => {
      const newId =
        prevItems.length > 0 ? Math.max(...prevItems.map((i) => i.id)) + 1 : 1;
      const newItem = { id: newId, ...newItemData };
      return [...prevItems, newItem];
    });
    showToast({
      message: `Item '${newItemData.name}' added successfully.`,
      visible: true,
    });
  };

  const handleAddStock = (item: Item, quantity: number) => {
    const updatedItem = { ...item, stock: item.stock + quantity };
    setItems((prevItems) =>
      prevItems.map((i) => (i.id === updatedItem.id ? updatedItem : i))
    );
    showToast({
      message: `${quantity} stock added to '${item.name}'.`,
      visible: true,
    });
  };

  const handleDeleteItem = (itemId: number) => {
    const itemToDelete = items.find((item) => item.id === itemId);
    setItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
    if (itemToDelete) {
      showToast({
        message: `Item '${itemToDelete.name}' deleted successfully.`,
        visible: true,
      });
    }
  };

  const handleReduceStock = (
    item: Item,
    quantity: number,
    details: { customerName: string; date: string; invoiceNumber: string }
  ) => {
    // Update item stock
    const updatedItem = { ...item, stock: item.stock - quantity };
    setItems((prevItems) =>
      prevItems.map((i) => (i.id === updatedItem.id ? updatedItem : i))
    );
    // Create new transaction
    setTransactions((prev) => {
      const newId =
        prev.length > 0 ? Math.max(...prev.map((t) => t.id)) + 1 : 1;
      const newTransaction: Transaction = {
        id: newId,
        itemId: item.id,
        itemName: item.name,
        quantity: quantity,
        ...details,
      };
      return [...prev, newTransaction];
    });
    showToast({
      message: `${quantity} of '${item.name}' sold to ${details.customerName}.`,
      visible: true,
    });
  };

  const tabContent = () => {
    switch (activeTab) {
      case "overview":
        const today = new Date().toISOString().split("T")[0];
        const totalStock = items.reduce((sum, item) => sum + item.stock, 0);
        const outOfStockCount = items.filter((item) => item.stock === 0).length;
        const transactionsToday = transactions.filter(
          (t) => t.date === today
        ).length;

        return (
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-text-primary mb-6 opacity-0 animate-fade-in-up">
              Dashboard Overview
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card: Total Items */}
              <div
                className="p-6 border-2 border-text-primary bg-background-default shadow-neo opacity-0 animate-fade-in-up"
                style={{ animationDelay: "100ms" }}
              >
                <InventoryIcon className="h-10 w-10 text-text-primary mb-3" />
                <h2 className="text-lg font-bold text-text-primary">
                  Total Unique Items
                </h2>
                <p className="text-4xl md:text-5xl font-black text-primary-dark">
                  {items.length}
                </p>
              </div>
              {/* Card: Total Stock */}
              <div
                className="p-6 border-2 border-text-primary bg-background-default shadow-neo opacity-0 animate-fade-in-up"
                style={{ animationDelay: "200ms" }}
              >
                <StockIcon className="h-10 w-10 text-text-primary mb-3" />
                <h2 className="text-lg font-bold text-text-primary">
                  Total Items in Stock
                </h2>
                <p className="text-4xl md:text-5xl font-black text-primary-dark">
                  {totalStock}
                </p>
              </div>
              {/* Card: Out of Stock */}
              <div
                className="p-6 border-2 border-text-primary bg-background-default shadow-neo opacity-0 animate-fade-in-up"
                style={{ animationDelay: "300ms" }}
              >
                <OutOfStockIcon className="h-10 w-10 text-text-primary mb-3" />
                <h2 className="text-lg font-bold text-text-primary">
                  Items Out of Stock
                </h2>
                <p className="text-4xl md:text-5xl font-black text-red-500">
                  {outOfStockCount}
                </p>
              </div>
              {/* Card: Transactions Today */}
              <div
                className="p-6 border-2 border-text-primary bg-background-default shadow-neo opacity-0 animate-fade-in-up"
                style={{ animationDelay: "400ms" }}
              >
                <TransactionIcon className="h-10 w-10 text-text-primary mb-3" />
                <h2 className="text-lg font-bold text-text-primary">
                  Transactions Today
                </h2>
                <p className="text-4xl md:text-5xl font-black text-primary-dark">
                  {transactionsToday}
                </p>
              </div>
              {/* Card: Number of Users */}
              {currentUser.role === "admin" && (
                <div
                  className="p-6 border-2 border-text-primary bg-background-default shadow-neo opacity-0 animate-fade-in-up"
                  style={{ animationDelay: "500ms" }}
                >
                  <UsersIcon className="h-10 w-10 text-text-primary mb-3" />
                  <h2 className="text-lg font-bold text-text-primary">
                    Number of Users
                  </h2>
                  <p className="text-4xl md:text-5xl font-black text-primary-dark">
                    {users.length}
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      case "items":
        return (
          <ItemsTab
            items={items}
            userRole={currentUser.role}
            onAddItem={handleAddItem}
            onAddStock={handleAddStock}
            onReduceStock={handleReduceStock}
            onDeleteItem={handleDeleteItem}
          />
        );
      case "print":
        return <PrintTab items={items} transactions={transactions} />;
      case "accounts":
        return (
          <AccountsTab
            currentUser={currentUser}
            users={users}
            onUpdateUser={onUpdateUser}
            onDeleteUser={onDeleteUser}
            onAddUser={onAddUser}
            showToast={showToast}
          />
        );
      default:
        return null;
    }
  };

  const tabs: {
    id: Tab;
    name: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: "overview", name: "Overview", icon: OverviewIcon },
    { id: "items", name: "Items", icon: ItemsIcon },
    { id: "print", name: "Print", icon: PrintIcon },
    { id: "accounts", name: "Accounts", icon: AccountsIcon },
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background-paper">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-primary-main border-b-4 md:border-b-0 md:border-r-4 border-text-primary shrink-0 flex flex-col">
        <div>
          <div className="p-4 border-b-4 border-text-primary">
            <Logo className="h-16 w-auto" />
          </div>
          <nav className="p-4">
            <ul>
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 text-left font-bold text-lg p-3 my-1 border-2 border-transparent transition-all duration-150 ${
                      activeTab === tab.id
                        ? "bg-background-default text-text-primary border-text-primary shadow-neo-sm"
                        : "text-text-primary hover:bg-primary-dark/50"
                    }`}
                  >
                    <tab.icon className="h-6 w-6" />
                    {tab.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="p-4 mt-auto border-t-4 border-text-primary">
          <RealTimeClock />
          <div className="mt-4 text-center">
            <p className="font-bold text-text-primary">Logged in as:</p>
            <p className="font-mono bg-background-default border-2 border-text-primary py-1">
              {currentUser.username}
            </p>
            <button
              onClick={onLogout}
              className="w-full mt-4 bg-yellow-300 text-text-primary font-bold py-2 px-4 border-2 border-text-primary shadow-neo-sm hover:bg-yellow-400 transition-all active:shadow-none active:transform active:translate-x-0.5 active:translate-y-0.5"
            >
              Log Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto">
        {tabContent()}
      </main>
    </div>
  );
};

export default DashboardPage;
