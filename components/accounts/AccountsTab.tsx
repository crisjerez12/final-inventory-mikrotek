
import React, { useState } from 'react';
import type { User } from '../../types.ts';
import EditUserModal from './modals/EditUserModal.tsx';
import DeleteUserModal from './modals/DeleteUserModal.tsx';
import UpdatePasswordModal from './modals/UpdatePasswordModal.tsx';
import AddUserModal from './modals/AddUserModal.tsx';

interface AccountsTabProps {
    currentUser: User;
    users: User[];
    onUpdateUser: (user: User) => void;
    onDeleteUser: (userId: number) => void;
    onAddUser: (user: { username: string; password: string }) => void;
    showToast: (toast: { message: string; visible: boolean }) => void;
}

type ModalState = 
    | { type: 'editUser', user: User }
    | { type: 'deleteUser', user: User }
    | { type: 'updatePassword' }
    | { type: 'addUser' }
    | null;


const AccountsTab: React.FC<AccountsTabProps> = ({ currentUser, users, onUpdateUser, onDeleteUser, onAddUser, showToast }) => {
    const [activeModal, setActiveModal] = useState<ModalState>(null);

    const staffUsers = users.filter(user => user.id !== currentUser.id);

    const handlePasswordUpdate = (newPassword: string) => {
        onUpdateUser({ ...currentUser, password: newPassword });
        showToast({ message: 'Password updated successfully.', visible: true });
        setActiveModal(null);
    };
    
    const handleUserAdd = (newUser: { username: string; password: string }) => {
        onAddUser(newUser);
        showToast({ message: `User '${newUser.username}' created successfully.`, visible: true });
        setActiveModal(null);
    };

    const handleUserUpdate = (updatedUser: User) => {
        onUpdateUser(updatedUser);
        showToast({ message: `User '${updatedUser.username}' updated successfully.`, visible: true });
        setActiveModal(null);
    };

    const handleUserDelete = (userId: number) => {
        const userToDelete = users.find(u => u.id === userId);
        onDeleteUser(userId);
        if (userToDelete) {
             showToast({ message: `User '${userToDelete.username}' has been deleted.`, visible: true });
        }
        setActiveModal(null);
    };

    return (
        <div className="animate-fade-in-up">
            <h1 className="text-3xl sm:text-4xl font-black text-text-primary mb-6">Account Management</h1>

            {/* Current User Info Card */}
            <div className="mb-8 p-6 border-2 border-text-primary bg-background-paper shadow-neo">
                <h2 className="text-2xl font-bold text-text-primary mb-4 border-b-2 border-text-primary pb-2">Your Information</h2>
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline">
                        <p className="font-bold text-text-primary mb-1 sm:mb-0 sm:w-28 sm:shrink-0">Username:</p>
                        <p className="flex-1 p-2 bg-gray-200 border-2 border-transparent font-mono">{currentUser.username}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline">
                        <p className="font-bold text-text-primary mb-1 sm:mb-0 sm:w-28 sm:shrink-0">Role:</p>
                        <p className="flex-1 p-2 bg-gray-200 border-2 border-transparent font-mono capitalize">{currentUser.role}</p>
                    </div>
                     <div className="flex flex-col sm:flex-row sm:items-baseline">
                        <p className="font-bold text-text-primary mb-1 sm:mb-0 sm:w-28 sm:shrink-0">Password:</p>
                        <p className="flex-1 p-2 bg-gray-200 border-2 border-transparent font-mono">**********</p>
                    </div>
                    <div className="mt-4 pt-4 border-t-2 border-text-primary/20">
                         <button 
                            onClick={() => setActiveModal({ type: 'updatePassword' })} 
                            className="bg-primary-main text-text-primary font-bold py-2 px-4 border-2 border-text-primary shadow-neo-sm hover:bg-primary-dark transition-all"
                        >
                            Update Password
                        </button>
                    </div>
                </div>
            </div>

            {/* Staff Management Section */}
            <div>
                 <div className="flex flex-wrap gap-4 justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-text-primary border-b-2 border-text-primary pb-2">Staff Management</h2>
                    <button 
                        onClick={() => setActiveModal({ type: 'addUser' })}
                        className="bg-primary-main text-text-primary font-bold py-2 px-4 border-2 border-text-primary shadow-neo-sm transition-all duration-150 ease-in-out hover:bg-primary-dark active:shadow-none active:transform active:translate-x-0.5 active:translate-y-0.5"
                    >
                        Add User
                    </button>
                 </div>
                 <div className="overflow-x-auto border-2 border-text-primary">
                    <table className="w-full min-w-[500px] text-left">
                        <thead className="bg-primary-main border-b-2 border-text-primary">
                            <tr>
                                <th className="p-3 font-black text-text-primary">Username</th>
                                <th className="p-3 font-black text-text-primary">Role</th>
                                <th className="p-3 font-black text-text-primary">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-background-default">
                            {staffUsers.length > 0 ? staffUsers.map((user, index) => (
                                <tr key={user.id} className={`border-b border-text-primary/20 ${index % 2 === 0 ? 'bg-background-default' : 'bg-background-paper'} hover:bg-primary-main/50`}>
                                    <td className="p-3 font-bold">{user.username}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 text-xs font-bold text-black rounded ${user.role === 'admin' ? 'bg-yellow-300' : 'bg-green-300'}`}>
                                            {user.role.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <div className="flex flex-wrap gap-2">
                                            <button onClick={() => setActiveModal({type: 'editUser', user})} className="text-xs font-bold py-1 px-2 bg-blue-300 text-black border-2 border-black shadow-neo-sm hover:bg-blue-400 active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all">Edit</button>
                                            <button onClick={() => setActiveModal({type: 'deleteUser', user})} className="text-xs font-bold py-1 px-2 bg-red-500 text-white border-2 border-black shadow-neo-sm hover:bg-red-600 active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={3} className="p-8 text-center text-text-primary">
                                        No staff accounts to display.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                 </div>
            </div>

            {/* Modals */}
            {activeModal?.type === 'updatePassword' && (
                <UpdatePasswordModal
                    isOpen={true}
                    onClose={() => setActiveModal(null)}
                    onUpdatePassword={handlePasswordUpdate}
                />
            )}
            {activeModal?.type === 'addUser' && (
                <AddUserModal
                    isOpen={true}
                    onClose={() => setActiveModal(null)}
                    onAddUser={handleUserAdd}
                />
            )}
            {activeModal?.type === 'editUser' && (
                <EditUserModal 
                    isOpen={true}
                    user={activeModal.user}
                    onClose={() => setActiveModal(null)}
                    onUpdate={handleUserUpdate}
                />
            )}
             {activeModal?.type === 'deleteUser' && (
                <DeleteUserModal
                    isOpen={true}
                    user={activeModal.user}
                    onClose={() => setActiveModal(null)}
                    onDelete={handleUserDelete}
                />
            )}
        </div>
    );
};

export default AccountsTab;
