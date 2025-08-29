
import React, { useState } from 'react';

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddUser: (user: { username: string; password: string }) => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ isOpen, onClose, onAddUser }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Username is required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    onAddUser({ username, password });
    // Reset form for next time, although the modal will close.
    setUsername('');
    setPassword('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4">
      <div className="bg-background-default border-4 border-text-primary shadow-neo-lg w-full max-w-md">
        <header className="p-4 border-b-4 border-text-primary flex justify-between items-center">
          <h2 className="text-2xl font-black text-text-primary">Add New User</h2>
          <button onClick={onClose} className="text-2xl font-black hover:text-red-500">&times;</button>
        </header>
        <form onSubmit={handleSubmit} noValidate>
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="newUsername" className="block text-sm font-bold text-text-primary mb-1">Username</label>
                <input
                  id="newUsername"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                  autoFocus
                />
              </div>
              <div>
                <label htmlFor="newUserPassword" className="block text-sm font-bold text-text-primary mb-1">Password</label>
                <input
                  id="newUserPassword"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                />
              </div>
              {error && <p className="text-red-600 text-sm bg-red-100 p-2 border border-red-600">{error}</p>}
            </div>
            <footer className="p-4 border-t-4 border-text-primary flex justify-end gap-4">
                 <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-gray-300">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary-main text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-primary-dark">Add User</button>
            </footer>
        </form>
      </div>
    </div>
  );
};

export default AddUserModal;
