import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/items/all");
        setItems(res.data);
      } catch (err) {
        console.error("Failed to fetch items:", err);
      }
    };

    fetchItems();
  }, []);

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const books = filteredItems.filter((item) => item.category === "Book");
  const stationery = filteredItems.filter((item) => item.category === "Stationery");

  return (
    <div className="home-container">
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search for books or stationery..."
        className="search-bar"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <h2>Available Books</h2>
      <div className="book-list">
        {books.length > 0 ? (
          books.map((item) => (
            <div className="item-card" key={item._id}>
              <img
                src={`http://localhost:5000${item.imageUrl}`}
                alt={item.title}
                className="item-image"
              />
              <h3>{item.title}</h3>
              <p>₹{item.price}</p>
              <Link to={`/book/${item._id}`} className="view-details">
                View Details
              </Link>
            </div>
          ))
        ) : (
          <p>No books found</p>
        )}
      </div>

      <h2>Available Stationery & Other Essentials</h2>
      <div className="stationery-list">
        {stationery.length > 0 ? (
          stationery.map((item) => (
            <div className="item-card" key={item._id}>
              <img
                src={`http://localhost:5000${item.imageUrl}`}
                alt={item.title}
                className="item-image"
              />
              <h3>{item.title}</h3>
              <p>₹{item.price}</p>
              <Link to={`/book/${item._id}`} className="view-details">
                View Details
              </Link>
            </div>
          ))
        ) : (
          <p>No stationery items found</p>
        )}
      </div>
    </div>
  );
};

export default Home;
