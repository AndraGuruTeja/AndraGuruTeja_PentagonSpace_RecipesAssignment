import React from "react";

function Pagination({ page, limit, total = 0, onChange }) {
  const totalPages = Math.ceil(total / limit) || 1;

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    onChange({ page: newPage, limit });
  };

  const handleLimitChange = (e) => {
    onChange({ page: 1, limit: Number(e.target.value) });
  };

  return (
    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
      <button onClick={() => handlePageChange(page - 1)} disabled={page <= 1}>Prev</button>
      <span>Page {page} of {totalPages}</span>
      <button onClick={() => handlePageChange(page + 1)} disabled={page >= totalPages}>Next</button>
      <label>
        Results per page:{" "}
        <select value={limit} onChange={handleLimitChange}>
          {[15, 20, 25, 30, 40, 50].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default Pagination;
