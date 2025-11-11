import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import styles from "./Marketplace.module.css";
import axios from "axios";

const Marketplace = () => {
  const { user, token } = useContext(AuthContext);

  // Dummy products
  const initialProducts = [
    {
      id: 1,
      name: "Handmade Basket",
      price: 15,
      description: "Rattan basket for storage",
      image:
        "https://m.media-amazon.com/images/I/61fUwilhjJL._AC_UF350,350_QL80_.jpg",
    },
    {
      id: 2,
      name: "Organic Soap",
      price: 5,
      description: "Natural soap with essential oils",
      image:
        "https://www.thesoapery.co.uk/cdn/shop/articles/Copy_of_Copy_of_Tea_tree_melt_and_pour_soap_-_2024-10-21T101600.303_1100x.jpg?v=1729502173",
    },
    {
      id: 3,
      name: "Beaded Necklace",
      price: 12,
      description: "Colorful handmade beads",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWJftpdJ9db3PK7kVCnGvX9spqwp8sgB0oQQ&s",
    },
  ];

  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(true);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        if (res.data && res.data.length > 0) {
          setProducts((prev) => [...prev, ...res.data]); // keep dummy + backend
        }
      } catch (err) {
        console.log("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (!user) {
    return <p className={styles.loginMessage}>Login to see this page</p>;
  }

  // Add new product
  const handleAdd = async () => {
    const name = prompt("Product name:");
    const price = prompt("Product price:");
    const desc = prompt("Product description:");
    const image = prompt("Image URL:");

    if (!name || !price || !desc || !image) return;

    const newProduct = {
      name,
      price: Number(price),
      description: desc,
      image,
    };

    try {
      const res = await axios.post("http://localhost:5000/api/products", newProduct, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts([...products, res.data]); // add backend product
    } catch (err) {
      console.error("Error adding product:", err);
      // fallback: add dummy version
      setProducts([
        ...products,
        { ...newProduct, id: Date.now() },
      ]);
    }
  };

  // Edit product
  const handleEdit = async (id) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    const newName = prompt("New product name:", product.name);
    if (!newName) return;

    try {
      const res = await axios.put(
        `http://localhost:5000/api/products/${id}`,
        { name: newName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProducts(products.map((p) => (p.id === id ? res.data : p)));
    } catch (err) {
      console.error("Error editing product:", err);
      setProducts(
        products.map((p) => (p.id === id ? { ...p, name: newName } : p))
      ); // fallback
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error deleting product:", err);
      setProducts(products.filter((p) => p.id !== id)); // fallback
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Marketplace</h2>
      <p className={styles.welcome}>Welcome {user.name}! Here are your products:</p>

      {loading && <p>Loading products...</p>}

      <div className={styles.productsGrid}>
        {products.map((product) => (
          <div key={product.id} className={styles.productCard}>
            <img src={product.image} alt={product.name} className={styles.productImage} />
            <h3 className={styles.productName}>{product.name}</h3>
            <p className={styles.productDesc}>{product.description}</p>
            <p className={styles.productPrice}>${product.price}</p>
            <button className={styles.editButton} onClick={() => handleEdit(product.id)}>
              Edit
            </button>
            <button className={styles.deleteButton} onClick={() => handleDelete(product.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <button className={styles.addButton} onClick={handleAdd}>
        Add New Product
      </button>
    </div>
  );
};

export default Marketplace;
