
import React, { useState, useCallback } from 'react';
import LoginPage from './components/LoginPage.tsx';
import DashboardPage from './components/DashboardPage.tsx';
import Toast from './components/Toast.tsx';
import type { User } from './types.ts';

// Mock user data for demonstration
const initialUsers: User[] = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
  { id: 2, username: 'staff', password: 'staff123', role: 'user' },
];

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [toast, setToast] = useState({ message: '', visible: false });

  const handleLogin = useCallback(async (user: string, pass: string) => {
    const foundUser = users.find(
      (u) => u.username === user && u.password === pass
    );

    if (foundUser) {
      setCurrentUser(foundUser);
      setToast({ message: `Welcome, ${foundUser.username}!`, visible: true });
      return { success: true };
    } else {
      return { success: false, error: 'Invalid username or password.' };
    }
  }, [users]);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(prevUsers => {
        const newUsers = prevUsers.map(u => (u.id === updatedUser.id ? { ...u, ...updatedUser } : u));
        // Also update the current user if they are the one being edited
        if (currentUser && currentUser.id === updatedUser.id) {
            setCurrentUser(prev => ({...prev!, ...updatedUser}));
        }
        return newUsers;
    });
  };
  
  const handleDeleteUser = (userId: number) => {
      setUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
  };

  const handleAddUser = (newUserData: { username: string; password: string }) => {
    setUsers(prevUsers => {
        const newId = prevUsers.length > 0 ? Math.max(...prevUsers.map(u => u.id)) + 1 : 1;
        const newUser: User = {
            id: newId,
            username: newUserData.username,
            password: newUserData.password,
            role: 'user' // New users are always 'user' by default
        };
        return [...prevUsers, newUser];
    });
  };

  const handleCloseToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <Toast 
        message={toast.message} 
        visible={toast.visible} 
        onClose={handleCloseToast} 
      />
      {currentUser ? (
        <DashboardPage 
            currentUser={currentUser} 
            users={users}
            onLogout={handleLogout}
            onUpdateUser={handleUpdateUser}
            onDeleteUser={handleDeleteUser}
            onAddUser={handleAddUser}
            showToast={setToast}
        />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;