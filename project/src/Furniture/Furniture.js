import "./Furniture.css";

function Furniture() {
  return (
    <div className="furniture">
      <h1 className="heading">Furniture Collection</h1>
      <p className="tagline">
        Comfort, style, and quality furniture for your home.
      </p>
      <div className="furniture-grid">
        <div className="furniture-card">
          <div className="badge">20% OFF</div>
          <img
            src="https://thesleepcompany.in/cdn/shop/files/Emperia.webp?v=1735024479"
            alt="Luxury Sofa"
          />
          <h3>Luxury Sofa</h3>
          <div className="rating">⭐⭐⭐⭐☆</div>
          <p className="price">
            ₹25,999 <span>₹32,499</span>
          </p>
          <div className="actions">
            <button className="cart-btn">Add to Cart</button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
        <div className="furniture-card">
          <div className="badge">New</div>
          <img
            src="https://pchomedecor.com/cdn/shop/files/IMG-20231119-WA0185.jpg?v=1700392360"
            alt="Dining Table"
          />
          <h3>Dining Table</h3>
          <div className="rating">⭐⭐⭐⭐⭐</div>
          <p className="price">
            ₹1,08,499 <span>₹1,22,999</span>
          </p>
          <div className="actions">
            <button className="cart-btn">Add to Cart</button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
        <div className="furniture-card">
          <div className="badge">Best Seller</div>
          <img
            src="https://www.estre.in/cdn/shop/files/2-min_7eb20058-c425-41a4-8140-21b38162b804.jpg?v=1743762724"
            alt="Chair"
          />
          <h3>Comfort Chair</h3>
          <div className="rating">⭐⭐⭐⭐☆</div>
          <p className="price">
            ₹6,299 <span>₹7,999</span>
          </p>
          <div className="actions">
            <button className="cart-btn">Add to Cart</button>
            <button className="buy-btn">Buy Now</button>
          </div>
        </div>
        <div className="furniture-card">
          <div className="badge">Premium</div>
          <img
            src="https://media.istockphoto.com/id/1419004817/photo/scandinavian-style-bedroom.jpg?s=612x612&w=0&k=20&c=Ca93cgVhsc1FpBV5t5S01UjilIbxuUjr0r0x78Kc1Ws="
            alt="Bed"
          />
          <h3>Queen Size Bed</h3>
          <div className="rating">⭐⭐⭐⭐⭐</div>
          <p className="price">
            ₹32,999 <span>₹39,999</span>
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

export default Furniture;