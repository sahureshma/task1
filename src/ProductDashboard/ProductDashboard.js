import React, { useEffect, useState } from "react";
import axios from "axios";
import { Modal } from "bootstrap";

import "./ProductDashboard.css";
import ProductTable from "../ProductTable/ProductTable";
import ProductForm from "../ProductForm/ProductForm";

const ProductDashboard = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // Fetch Products
  const getProducts = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setProducts(res.data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Add Product
  const addProduct = async (data) => {
    const res = await axios.post("https://fakestoreapi.com/products", data);
    setProducts([res.data, ...products]);
  };

  // Edit Product
  const updateProduct = async (data) => {
    const res = await axios.put(
      `https://fakestoreapi.com/products/${data.id}`,
      data
    );
    setProducts(products.map((p) => (p.id === data.id ? { ...p, ...res.data } : p)));
    setEditingProduct(null);
  };

  // Delete Product
  const deleteProduct = async (id) => {
    await axios.delete(`https://fakestoreapi.com/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  // Search + Category Filter
  const filtered = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" ? true : p.category === category;
    return matchSearch && matchCategory;
  });

  // Reset page when search or category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = filtered.slice(indexOfFirst, indexOfLast);

  return (
    <div className="container py-4">

      <h2 className="dashboard-title">Premium Product Management Dashboard</h2>

      {/* Search + Filter + Add */}
      <div className="action-bar d-flex gap-2 flex-wrap">

        {/* Search */}
        <input
          type="text"
          className="form-control search-box"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category Filter */}
        <select
          className="form-select filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="men's clothing">Men Clothing</option>
          <option value="women's clothing">Women Clothing</option>
          <option value="jewelery">Jewelery</option>
          <option value="electronics">Electronics</option>
        </select>

        {/* Add Product */}
        <button
          className="btn add-btn"
          onClick={() => {
            setEditingProduct(null);
            const modalEl = document.getElementById("productModal");
            const modal = new Modal(modalEl);
            modal.show();
          }}
        >
          + Add Product
        </button>

      </div>

      {/* Product Table */}
      <ProductTable
        products={currentProducts}
        setEditingProduct={setEditingProduct}
        deleteProduct={deleteProduct}
        setSelectedProduct={setSelectedProduct}
      />

      {/* Form Modal */}
      <ProductForm
        addProduct={addProduct}
        updateProduct={updateProduct}
        editingProduct={editingProduct}
      />

      {/* Product Details Modal */}
      <div className="modal fade" id="productDetailModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            {selectedProduct && (
              <>
                <div className="modal-header bg-success text-white">
                  <h5 className="modal-title">{selectedProduct.title}</h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    data-bs-dismiss="modal"
                  ></button>
                </div>
                <div className="modal-body text-center">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    style={{ width: "150px", height: "150px", objectFit: "contain" }}
                  />
                  <p className="mt-3"><strong>Category:</strong> {selectedProduct.category}</p>
                  <p><strong>Price:</strong> ₹{(selectedProduct.price * 83).toLocaleString("en-IN")}</p>
                  <p><strong>Description:</strong> {selectedProduct.description}</p>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-4">
        <nav>
          <ul className="pagination">

            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                Previous
              </button>
            </li>

            {Array.from({ length: Math.ceil(filtered.length / itemsPerPage) }).map((_, index) => (
              <li
                key={index}
                className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
              >
                <button className="page-link" onClick={() => setCurrentPage(index + 1)}>
                  {index + 1}
                </button>
              </li>
            ))}

            <li
              className={`page-item ${
                currentPage === Math.ceil(filtered.length / itemsPerPage) ? "disabled" : ""
              }`}
            >
              <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
                Next
              </button>
            </li>

          </ul>
        </nav>
      </div>

    </div>
  );
};

export default ProductDashboard;
