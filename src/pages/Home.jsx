import React from "react";
import styles from "./Home.module.css";

const trendingProducts = [
  { id: 1, name: "Handmade Basket", price: 15, image: "https://m.media-amazon.com/images/I/61fUwilhjJL._AC_UF350,350_QL80_.jpg" },
  { id: 2, name: "Organic Soap", price: 5, image: "https://www.thesoapery.co.uk/cdn/shop/articles/Copy_of_Copy_of_Tea_tree_melt_and_pour_soap_-_2024-10-21T101600.303_1100x.jpg?v=1729502173g" },
  { id: 3, name: "Beaded Necklace", price: 12, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWJftpdJ9db3PK7kVCnGvX9spqwp8sgB0oQQ&s" },
  { id: 4, name: "Woven Mat", price: 20, image: "https://i.pinimg.com/736x/34/0c/5d/340c5d311e44a9b56406cc31febc55d2.jpg" },
];

const recommendedProducts = [
  { id: 5, name: "Clay Pot", price: 10, image: "https://tiimg.tistatic.com/fp/1/008/929/clay-pot-372.jpg" },
  { id: 6, name: "Handmade Earrings", price: 8, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0lux7AU24beLCDKAJsjBIZCBZq-FxPCMtvGGWO2qYHweu2J-mUx1p28zu1Xihla8DJZk&usqp=CAU" },
  { id: 7, name: "Natural Lip Balm", price: 4, image: "https://baskinnature.in/wp-content/uploads/2024/08/Pink.webp" },
  { id: 8, name: "Woven Bag", price: 18, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcnpe04o8wVP5E7T51gK8dwgu9CK6TDFIaGQ&s" },
];

const Home = () => {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Welcome to She-Commerce Hub </h1>
        <p className={styles.subtitle}>
          Empowering women to build and grow their online businesses.
        </p>
      </div>

      {/* Trending Products */}
      <div className={styles.trendingSection}>
        <h2 className={styles.trendingTitle}>🔥 Trending Products</h2>
        <div className={styles.productsGrid}>
          {trendingProducts.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <img
                src={product.image}
                alt={product.name}
                className={styles.productImage}
              />
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productPrice}>${product.price}</p>
              <button className={styles.buyButton}>View / Buy</button>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Products */}
      <div className={styles.recommendedSection}>
        < br></br>
        <h2 className={styles.recommendedTitle}> Recommended for You</h2>
        <br></br>
        <div className={styles.productsGrid}>
          {recommendedProducts.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <img
                src={product.image}
                alt={product.name}
                className={styles.productImage}
              />
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productPrice}>${product.price}</p>
              <button className={styles.buyButton}>View / Buy</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
