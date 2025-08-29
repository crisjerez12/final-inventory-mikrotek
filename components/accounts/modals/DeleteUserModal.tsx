import React from 'react';
import type { User } from '../../../types.ts';

interface DeleteUserModalProps {
  isOpen: boolean;
  user: User;
  onClose: () => void;
  onDelete: (userId: number) => void;
}

const DeleteUserModal: React.FC<DeleteUserModalProps> = ({ isOpen, user, onClose, onDelete }) => {
  
  const handleDelete = () => {
    onDelete(user.id);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center p-4">
      <div className="bg-background-default border-4 border-text-primary shadow-neo-lg w-full max-w-md">
        <header className="p-4 border-b-4 border-text-primary flex justify-between items-center">
          <h2 className="text-2xl font-black text-red-600">Delete User</h2>
          <button onClick={onClose} className="text-2xl font-black hover:text-red-500">&times;</button>
        </header>
        <div className="p-6">
            <p className="text-lg">Are you sure you want to permanently delete this user account?</p>
            <div className="mt-4 p-4 bg-red-100 border-2 border-red-600">
                <p className="font-bold text-red-900">{user.username}</p>
                <p className="text-sm text-red-800">This action cannot be undone and the user will lose all access.</p>
            </div>
        </div>
        <footer className="p-4 border-t-4 border-text-primary flex justify-end gap-4">
             <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-text-primary font-bold border-2 border-text-primary shadow-neo-sm hover:bg-gray-300">Cancel</button>
             <button onClick={handleDelete} className="px-4 py-2 bg-red-500 text-white font-bold border-2 border-text-primary shadow-neo-sm hover:bg-red-600">Delete User</button>
        </footer>
      </div>
    </div>
  );
};

export default DeleteUserModal;
