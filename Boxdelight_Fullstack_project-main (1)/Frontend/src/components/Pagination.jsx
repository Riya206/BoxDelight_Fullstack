import React from "react";

const Pagination = ({ currentPage, totalItems, pageSize, onPageChange }) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav style={styles.wrapper} aria-label="Pagination">
      <span style={styles.summary}>
        Page {currentPage} of {totalPages}
      </span>
      <div style={styles.controls}>
        <button
          type="button"
          style={currentPage === 1 ? styles.disabledButton : styles.button}
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>
        {pages.map((page) => (
          <button
            type="button"
            key={page}
            style={page === currentPage ? styles.activeButton : styles.pageButton}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          style={currentPage === totalPages ? styles.disabledButton : styles.button}
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </nav>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    paddingTop: 20,
    flexWrap: "wrap"
  },
  summary: { color: "#6b7280", fontSize: 14 },
  controls: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  button: {
    border: "1px solid #d4d4d8",
    borderRadius: 7,
    background: "#fff",
    color: "#18181b",
    padding: "8px 12px",
    cursor: "pointer"
  },
  disabledButton: {
    border: "1px solid #e5e7eb",
    borderRadius: 7,
    background: "#f4f4f5",
    color: "#a1a1aa",
    padding: "8px 12px",
    cursor: "not-allowed"
  },
  pageButton: {
    width: 36,
    height: 36,
    border: "1px solid #d4d4d8",
    borderRadius: 7,
    background: "#fff",
    color: "#18181b",
    cursor: "pointer"
  },
  activeButton: {
    width: 36,
    height: 36,
    border: "1px solid #f59e0b",
    borderRadius: 7,
    background: "#f59e0b",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer"
  }
};

export default Pagination;
