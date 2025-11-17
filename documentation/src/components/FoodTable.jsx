import React from "react";

export const FoodTable = ({
  entries = [],
  page,
  totalPages,
  setPage,
  onEdit,
  onDelete,
  isUnlocked,
}) => {
  if (!Array.isArray(entries) || entries.length === 0) {
    return (
      <div className="text-center mt-4">
        <h5>No expense records found.</h5>
      </div>
    );
  }

  return (
    <div className="table-responsive mt-4">
      <table className="table table-bordered table-striped text-center align-middle shadow-sm">
        <thead className="table-primary">
          <tr>
            <th>Username</th>
            <th>Food Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Location</th>
            <th>Date</th>
            <th>Receipt / Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {entries.map((item, index) => (
            <tr key={item._id || index}>
              <td>{item.username || "-"}</td>
              <td>{item.foodName || "-"}</td>
              <td>{item.quantity || "-"}</td>
              <td>{item.price || "-"}</td>
              <td>{item.location || "-"}</td>
              <td>
                {item.date ? new Date(item.date).toLocaleDateString() : "-"}
              </td>
              <td>
                {item.image ? (
                  item.image.endsWith(".pdf") ? (
                    <a
                      href={`http://localhost:5000/${item.image}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-primary"
                    >
                      View PDF
                    </a>
                  ) : (
                    <img
                      src={`http://localhost:5000/uploads/${item.image}`}
                      alt="food"
                      style={{
                        width: "100px",
                        height: "100px",
                        borderRadius: "8px",
                      }}
                    />
                  )
                ) : (
                  <span className="text-muted">No File</span>
                )}
              </td>

              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => onEdit(item)}
                  disabled={!isUnlocked}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(item._id)}
                  disabled={!isUnlocked}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-2 mt-3">
        <button
          className="btn btn-outline-primary btn-sm"
          disabled={page <= 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          ◀ Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          className="btn btn-outline-primary btn-sm"
          disabled={page >= totalPages}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
};
