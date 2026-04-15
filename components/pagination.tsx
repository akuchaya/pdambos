'use client';

import React from 'react';

interface PaginationProps {
  currentPage: number;
  count: number;
  perPage: number;
  colorActive: string;
  colorPage: string;
  optionPerPage: number[];
  id: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  count,
  perPage,
  colorActive,
  colorPage,
  optionPerPage,
  id,
}) => {
  const totalPages = Math.ceil(count / perPage);

  const handlePageChange = (page: number) => {
    // Implement page change logic, e.g., update URL or state
    console.log('Change to page:', page);
  };

  const handlePerPageChange = (newPerPage: number) => {
    // Implement per page change logic
    console.log('Change per page to:', newPerPage);
  };

  return (
    <div className="flex items-center justify-between mt-4">
      <div>
        <label htmlFor={`perPage-${id}`} className="mr-2">Items per page:</label>
        <select
          id={`perPage-${id}`}
          value={perPage}
          onChange={(e) => handlePerPageChange(Number(e.target.value))}
          className="border border-gray-300 rounded px-2 py-1"
        >
          {optionPerPage.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 border border-gray-300 rounded mr-2 disabled:opacity-50"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`px-3 py-1 border border-gray-300 rounded mr-2 ${
              page === currentPage ? colorActive : colorPage
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;