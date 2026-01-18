import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./BookDetails.css";

const BookDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/items/all");
        const foundItem = res.data.find((i) => i._id === id);
        setItem(foundItem);
      } catch (error) {
        console.error("Error fetching item:", error);
      }
    };

    fetchItem();
  }, [id]);

  if (!item) {
    return <h2 className="not-found">Item not found!</h2>;
  }

  return (
    <div className="book-details-container">
      <img
        src={`http://localhost:5000${item.imageUrl}`}
        alt={item.title}
        className="book-image"
      />

      <div className="book-info">
        <h2>{item.title}</h2>
        <p>{item.details}</p>
        <h3>Price: ₹{item.price}</h3>
        <h4>Seller Contact: {item.phone}</h4>

        {/* Optional action instead of cart */}
        <p style={{ marginTop: "10px", color: "green" }}>
          📞 Contact seller to buy this item
        </p>
      </div>
    </div>
  );
};

export default BookDetails;
