import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddItem.css";

const AddItem = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [details, setDetails] = useState("");
  const [category, setCategory] = useState("Book");
  const [phone, setPhone] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !price || !details || !phone || !imageFile) {
      alert("Please fill in all fields!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("details", details);
    formData.append("category", category);
    formData.append("phone", phone);
    formData.append("image", imageFile); // must match backend field name

    try {
      const res = await axios.post("http://localhost:5000/api/items/add", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(res.data.message || "Item added successfully!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to add item");
    }
  };

  return (
    <div className="add-item-container">
      <h2>Add an Item</h2>
      <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />

        <label>Price (₹):</label>
        <input 
          type="number" 
          value={price} 
          onChange={(e) => setPrice(e.target.value)} 
          required 
        />

        <label>Details:</label>
        <textarea 
          value={details} 
          onChange={(e) => setDetails(e.target.value)} 
          required 
        />

        <label>Category:</label>
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Book">Book</option>
          <option value="Stationery">Stationery</option>
        </select>

        <label>Phone Number:</label>
        <input 
          type="tel" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          required 
        />

        <label>Upload Image:</label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={(e) => setImageFile(e.target.files[0])} 
          required 
        />

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
};

export default AddItem;
