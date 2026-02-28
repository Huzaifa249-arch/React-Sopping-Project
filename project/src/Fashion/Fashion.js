import "./Fashion.css";

function Fashion() {
  return (
    <div className="fashion">
      <h1 className="fashion-title">Fashion Store</h1>
      <p className="fashion-subtitle">
        Style for Men, Women & Kids – all in one place
      </p>
      <div className="fashion-grid">
        <div className="fashion-card">
          <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
            alt="Men Fashion"
          />
          <span>Men</span>
        </div>
        <div className="fashion-card">
          <img src="https://imgmediagumlet.lbb.in/media/2025/07/687f6b3bca2c8511aca8a74d_1753180987647.jpg"
            alt="Women Fashion"
          />
          <span>Women</span>
        </div>
        <div className="fashion-card">
          <img src="https://www.shutterstock.com/image-photo/cute-children-winter-clothes-on-600nw-2701144007.jpg"
            alt="Children Fashion"
          />
          <span>Children</span>
        </div>
        <div className="fashion-card">
          <img src="https://s.alicdn.com/@sc04/kf/Ha91351157d62439bab5014e59111e64d1/1-1-Hot-Women-s-Luxury-Brand-Shoes-Leather-High-Heels-Luxury-Women-s-Shoes-Big-Women-s-Shoes-High-Heels.jpg"
            alt="Sandals"
          />
          <span>Sandals</span>
        </div>
        <div className="fashion-card">
          <img src="https://images.squarespace-cdn.com/content/v1/5a49091d1f318dd63985ae87/1556138275926-IIQRRDOYKJSK7ZQ41ILQ/Capsule+Accessories+Collection+-+Must+Have+Jewelry+Pieces_01.JPG"
            alt="Accessories"
          />
          <span>Accessories</span>
        </div>
      </div>
    </div>
  );
}
export default Fashion;