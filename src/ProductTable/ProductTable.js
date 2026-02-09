import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Modal } from "bootstrap";
import './ProductTable.css'
const ProductTable = ({ products, setEditingProduct, deleteProduct, setSelectedProduct }) => {

  const handleRowClick = (p) => {
    setSelectedProduct(p);
    const modalEl = document.getElementById("productDetailModal");
    const modal = new Modal(modalEl);
    modal.show();
  };

  const handleEditClick = (e, p) => {
    e.stopPropagation();
    setEditingProduct(p);
    const modalEl = document.getElementById("productModal");
    const modal = new Modal(modalEl);
    modal.show();
  };

  const handleDeleteClick = (e, id) => {
    e.stopPropagation();
    deleteProduct(id);
  };

  return (
    <div className="table-responsive product-table-container">
     <table className="table custom-table align-middle">
  <thead>
    <tr>
      <th>Preview</th>       {/* <-- new image column */}
      <th>Title</th>
      <th>Price (₹)</th>
      <th>Category</th>
      <th width="140">Actions</th>
    </tr>
  </thead>

  <tbody>
    {products.map((p) => (
      <tr
        key={p.id}
        className="table-row-3d clickable-row"
        onClick={() => handleRowClick(p)}
      >
        {/* Image Preview */}
        <td>
          <img
            src={p.image}           // make sure image URL is correct
            alt={p.title}
            style={{ width: "50px", height: "50px", objectFit: "contain" }}
          />
        </td>

        <td className="text-start fw-semibold">{p.title}</td>
        <td className="fw-bold">
          ₹{(p.price * 83).toLocaleString("en-IN")}
        </td>
        <td className="text-capitalize">{p.category}</td>
        <td>
          <button
            className="btn btn-edit me-2"
            onClick={(e) => handleEditClick(e, p)}
          >
            <FaEdit />
          </button>
          <button
            className="btn btn-delete"
            onClick={(e) => handleDeleteClick(e, p.id)}
          >
            <FaTrash />
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

    </div>
  );
};

export default ProductTable;
