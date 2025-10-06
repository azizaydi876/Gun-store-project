import React, { useState } from "react";

const AddGunForm = ({ setView, handleNewGun }) => {
  const [newGun, setNewGun] = useState({
    name: "",
    calibre: "",
    price: "",
    categoryId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewGun((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  


  return (
    <div className="add-product-container">
      <h2 className="add-product-title">🛠️ Add New Gun</h2>

      <form onSubmit={(e) => handleNewGun(e, newGun)} className="add-product-form">
        <div className="form-group">
          <label><b>Name</b></label>
          <input
            type="text"
            name="name"
            placeholder="Enter gun name"
            value={newGun.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label><b>Calibre</b></label>
          <input
            type="text"
            name="calibre"
            placeholder="Enter calibre"
            value={newGun.calibre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label><b>Price</b></label>
          <input
            type="number"
            name="price"
            placeholder="Enter price"
            value={newGun.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label><b>Category ID</b></label>
          <input
            type="number"
            name="categoryId"
            placeholder="Enter category ID"
            value={newGun.categoryId}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">➕ Add Gun</button>
        <button type="button" onClick={() => setView("AllGuns")}>🏠 Home</button>
      </form>
    </div>
  );
};

export default AddGunForm;
