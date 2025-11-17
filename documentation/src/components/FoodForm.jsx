import React from "react";

export const FoodForm = ({ formData, handleChange, handleSubmit, handleClear }) => {
  return (
    <form
      onSubmit={handleSubmit}
      className="card p-4 shadow mb-4"
      style={{ maxWidth: "600px", margin: "0 auto", borderRadius: "15px" }}
    >
      <h4 className="text-center fw-bold text-primary mb-3">
        {formData.id ? "Update Expense" : "Add New Expense"}
      </h4>

      <div className="mb-3">
        <label className="form-label fw-bold">Username</label>
        <input
          type="text"
          name="username"
          className="form-control"
          value={formData.username}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Food Name</label>
        <input
          type="text"
          name="foodName"
          className="form-control"
          value={formData.foodName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Quantity</label>
        <input
          type="number"
          name="quantity"
          className="form-control"
          value={formData.quantity}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Price</label>
        <input
          type="number"
          name="price"
          className="form-control"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Location</label>
        <input
          type="text"
          name="location"
          className="form-control"
          value={formData.location}
          onChange={handleChange}
          required
        />
      </div>

      
      <div className="mb-3">
        <label className="form-label fw-bold">Date</label>
        <input
          type="date"
          name="date"
          className="form-control"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
  <label className="form-label fw-bold">Upload Image / PDF</label>
  <input
    type="file"
    name="image"
    className="form-control"
    accept=".jpg,.jpeg,.png,.pdf"
    onChange={(e) => handleChange(e)}
  />
</div>


      <div className="d-flex justify-content-between">
        <button type="submit" className="btn fw-bold ps-4 pe-4 btn-primary">
          {formData.id ? "Update" : "Add"}
        </button>
        <button type="button" className="btn btn-secondary fw-bold " onClick={handleClear}>
          Clear
        </button>
      </div>
    </form>
  );
};
