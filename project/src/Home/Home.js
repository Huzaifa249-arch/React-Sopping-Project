import "./Home.css";

function Home() {
  return (
    <body>
    <div className="home">
      <h1 className="heading">Welcome to SmartShop</h1>

      <p className="tagline">
        SmartShop is your one-stop destination for quality electronics, stylish
        furniture, elegant interiors, trendy fashion, and trusted beauty
        products — all in one place.
      </p>

      <div className="category-grid">
        <div class="pic">
        <img src="https://res.cloudinary.com/jerrick/image/upload/v1740658144/67c055e09f7d7d001d9227bf.jpg" alt="electronics"></img>
        <a href="/Electronics">Electronics</a>
        </div>
        <div class="pic">
          <img src="https://nobili-design.com/storage/gallery/3188/lg/8936modern_living_rooms_with_the_right_furniture.jpg" alt="Furniture"></img>
        <a href="/Furniture">Furniture</a>
        </div>
        <div class="pic">
        <img src="https://cdn.britannica.com/35/222035-050-C68AD682/makeup-cosmetics.jpg" alt="Beauty"></img>
        <a href="/Beauty">Beauty</a>
        </div>
        <div class="pic">
          <img src="https://m.media-amazon.com/images/I/71jCMA-X-tL._AC_UY350_.jpg" alt="Fashion"></img>
        <a href="/Fashion">Fashion</a>
        </div>
      </div>
    </div>
    </body>
  );
}

export default Home;
