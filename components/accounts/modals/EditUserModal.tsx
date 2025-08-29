import React, { useState, useEffect } from 'react';
import type { User } from '../../../types.ts';

interface EditUserModalProps {
  isOpen: boolean;
  user: User;
  onClose: () => void;
  onUpdate: (user: User) => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ isOpen, user, onClose, onUpdate }) => {
  const [username, setUsername] = useState(user.username);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Reset state if the user prop changes (e.g., opening modal for a different user)
  useEffect(() => {
    setUsername(user.username);
    setPassword('');
    setError('');
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Username cannot be empty.');
      return;
    }
    if (password && password.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    const updatedUser: User = { ...user, username };
    if (password) {
        updatedUser.password = password;
    }

    onUpdate(updatedUser);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4">
      <div className="bg-background-default border-4 border-text-primary shadow-neo-lg w-full max-w-md">
        <header className="p-4 border-b-4 border-text-primary flex justify-between items-center">
          <h2 className="text-2xl font-black text-text-primary">Edit User</h2>
          <button onClick={onClose} className="text-2xl font-black hover:text-red-500">&times;</button>
        </header>
        <form onSubmit={handleSubmit} noValidate>
            <div className="p-6 space-y-4">
              <p>Editing account for: <span className="font-bold">{user.username}</span></p>
              <div>
                <label htmlFor="editUsername" className="block text-sm font-bold text-text-primary mb-1">Username</label>
                <input
                  id="editUsername"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                  required
                />
              </div>
              <div>
                <label htmlFor="editPassword" className="block text-sm font-bold text-text-primary mb-1">New Password (Optional)</label>
                <input
                  id="editPassword"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Leave blank to keep unchanged"
                  className="w-full p-2 bg-background-paper border-2 border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary"
                />
              </div>
              {error && <p className="text-red-600 text-sm bg-red-100 p-2 border border-red-600">{error}</p>}
            </div>
            <footer className="p-4 border-t-4 border-text-primary flex justify-end gap-4">
                 <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-gray-300">Cancel</button>
                 <button type="submit" className="px-4 py-2 bg-primary-main text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-primary-dark">Save Changes</button>
            </footer>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;
