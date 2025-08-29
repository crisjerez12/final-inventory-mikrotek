
import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-2">
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className="px-4 py-2 w-full sm:w-auto bg-primary-main text-text-primary font-bold border-2 border-text-primary shadow-neo-sm transition-all hover:bg-primary-dark disabled:bg-gray-300 disabled:shadow-none disabled:cursor-not-allowed"
      >
        Previous
      </button>
      <span className="font-bold text-text-primary">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="px-4 py-2 w-full sm:w-auto bg-primary-main text-text-primary font-bold border-2 border-text-primary shadow-neo-sm transition-all hover:bg-primary-dark disabled:bg-gray-300 disabled:shadow-none disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
