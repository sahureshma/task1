import React, { useEffect, useState } from "react";

const ProductForm = ({ addProduct, updateProduct, editingProduct }) => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    image: "",
  });

  useEffect(() => {
    if (editingProduct) setForm(editingProduct);
    else setForm({ title: "", price: "", category: "", image: "" });
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    editingProduct ? updateProduct(form) : addProduct(form);
    document.getElementById("closeModal").click();
  };

  return (
    <div className="modal fade" id="productModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content glass-modal">
          <div className="modal-header modal-header-custom">
            <h5 className="modal-title">
              {editingProduct ? "✏️ Edit Product" : "➕ Add Product"}
            </h5>
            <button
              id="closeModal"
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Product Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />

              <input
                type="number"
                className="form-control mb-3"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Category"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                required
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                required
              />
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button className="btn btn-success">
                {editingProduct ? "Update" : "Add"}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default ProductForm;
