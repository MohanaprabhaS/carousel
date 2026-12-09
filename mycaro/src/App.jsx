
import React, { useState } from "react";
import "./App.css";

function App() {
  const images = [
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
    "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=800",
    "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=800",
    "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800"
  ];

  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((current + 1) % images.length);
  };

  const previousImage = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };

  return (
    <div className="container">
      <div className="main">
        <h1>Image Carousel</h1>
        <p className="subtitle">Explore beautiful images</p>

        <div className="carousel">
          <img src={images[current]} alt="Carousel slide" />

          <div className="buttons">
            <button onClick={previousImage}>Previous</button>
            <button onClick={nextImage}>Next</button>
          </div>

          <p className="count">
            Image {current + 1} of {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
