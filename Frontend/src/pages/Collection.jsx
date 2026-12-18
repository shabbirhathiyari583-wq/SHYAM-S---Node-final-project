
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";

import "../ui/Collection.css";

const CollectionCard = ({ item }) => (
  <Link
    to={`/collections/${item.description}`}
    className="collection-card"
  >
    <div className="collection-image-box">
      <img
        src={item.img}
        alt={item.categoryname}
        className="collection-img"
      />

      <span className="collection-arrow">
        <FiArrowUpRight size={16} />
      </span>
    </div>

    <h3 className="collection-title">
      {item.categoryname}
    </h3>
  </Link>
);

const Collection = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/allcat"
        );

        console.log("Categories:", response.data.categories);

        setCollections(response.data.categories);

      } catch (err) {
        console.error("API Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  return (
    <section className="collection-section">
      <Container className="collection-container">

        <h2 className="collection-heading">
          Collections
        </h2>

        {loading && <p>Loading Collections...</p>}

        {error && <p>{error}</p>}

        <Row className="g-4">
          {collections.map((item) => (
            <Col key={item._id} xs={6} md={3}>
              <CollectionCard item={item} />
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
};

export default Collection;
