import "./Electronics.css";

function Electronics() {
  return (
    <div className="electronics">
      <h1 className="heading">Electronics Store</h1>
      <p className="tagline">
        Latest gadgets, smart devices, and top electronics at best prices.
      </p>
      <div className="electronics-grid">
        <div className="electronics-card">
          <div className="badge">New</div>
          <img src="https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/314446_0_bx2gmq.png"
            alt="Smartphone"
          />
          <h3>Smartphone Pro</h3>
          <div className="rating">⭐⭐⭐⭐⭐</div>
          <p className="price">
            ₹39,999 <span>₹45,999</span>
          </p>
          <div className="actions">
            <button className="cart-btn">Add to Cart</button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
        <div className="electronics-card">
          <div className="badge">20% OFF</div>
          <img src="https://static0.pocketlintimages.com/wordpress/wp-content/uploads/wm/164091-laptops-news-apple-s-macbook-air-could-be-getting-bigger-in-2023-image1-4ckrvmv5j7.jpg?w=1600&h=900&fit=crop"
            alt="Laptop"
          />
          <h3>Macbook</h3>
          <div className="rating">⭐⭐⭐⭐☆</div>
          <p className="price">
            ₹79,999 <span>₹99,999</span>
          </p>

          <div className="actions">
            <button className="cart-btn">Add to Cart</button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
        <div className="electronics-card">
          <div className="badge">Best Seller</div>
          <img src="https://m.media-amazon.com/images/I/610ub5kytVL._AC_UF1000,1000_QL80_.jpg"
            alt="Headphones"
          />
          <h3>Wireless Headphones</h3>
          <div className="rating">⭐⭐⭐⭐⭐</div>
          <p className="price">
            ₹5,999 <span>₹7,499</span>
          </p>
          <div className="actions">
            <button className="cart-btn">Add to Cart</button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
        <div className="electronics-card">
          <div className="badge">Trending</div>
          <img src="https://images-cdn.ubuy.co.in/653dca4638b3b6351c03b03e-smart-watch-for-android-and-iphone.jpg"
            alt="Smart Watch"
          />
          <h3>Smart Watch</h3>
          <div className="rating">⭐⭐⭐⭐☆</div>
          <p className="price">
            ₹9,999 <span>₹12,999</span>
          </p>

          <div className="actions">
            <button className="cart-btn">Add to Cart</button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Electronics;
