import React from "react";

const AdminPagination = ({
  page,
  pageSize,
  totalItems,
  onPageChange,
  label = "items"
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, totalItems);

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div style={styles.pagination}>
      <span style={styles.summary}>
        Showing {start}-{end} of {totalItems} {label}
      </span>

      <div style={styles.controls}>
        <button
          style={{
            ...styles.pageButton,
            ...(safePage === 1 ? styles.disabledButton : {})
          }}
          disabled={safePage === 1}
          onClick={() => onPageChange(safePage - 1)}
        >
          Previous
        </button>

        {pages.map((item) => (
          <button
            key={item}
            style={item === safePage ? styles.activePage : styles.pageButton}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        ))}

        <button
          style={{
            ...styles.pageButton,
            ...(safePage === totalPages ? styles.disabledButton : {})
          }}
          disabled={safePage === totalPages}
          onClick={() => onPageChange(safePage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminPagination;

const styles = {
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap",
    paddingTop: "18px",
    marginTop: "12px",
    borderTop: "1px solid #f1f1f1"
  },
  summary: {
    color: "#667085",
    fontSize: "14px",
    fontWeight: "600"
  },
  controls: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "8px",
    flexWrap: "wrap"
  },
  pageButton: {
    minWidth: "38px",
    minHeight: "38px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    background: "#fff",
    color: "#374151",
    padding: "8px 12px",
    fontWeight: "700",
    cursor: "pointer"
  },
  activePage: {
    minWidth: "38px",
    minHeight: "38px",
    border: "1px solid #f59e0b",
    borderRadius: "8px",
    background: "#f59e0b",
    color: "#fff",
    padding: "8px 12px",
    fontWeight: "800",
    cursor: "pointer"
  },
  disabledButton: {
    opacity: 0.45,
    cursor: "not-allowed"
  }
};
