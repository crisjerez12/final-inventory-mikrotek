import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, visible, onClose }) => {
  // This state ensures the component stays in the DOM long enough for the exit animation to play.
  const [isRendered, setIsRendered] = useState(visible);

  useEffect(() => {
    if (visible) {
      setIsRendered(true);
    } else {
      // When the toast is hidden, we wait for the animation to finish before removing it.
      const timer = setTimeout(() => {
        setIsRendered(false);
      }, 300); // This duration should match the CSS transition duration.
      return () => clearTimeout(timer);
    }
  }, [visible]);
  
  useEffect(() => {
    // Set up the auto-dismiss timer when the toast becomes visible.
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // Auto-dismiss after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!isRendered) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`fixed bottom-5 right-5 z-50 max-w-sm w-full transition-all duration-300 ease-out transform ${
        visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className="bg-primary-main text-text-primary font-bold p-4 border-2 border-text-primary shadow-neo flex items-center justify-between space-x-4">
        <span className="flex-grow">{message}</span>
        <button
          onClick={onClose}
          aria-label="Close notification"
          className="p-1 leading-none text-2xl font-black hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-text-primary"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default Toast;
