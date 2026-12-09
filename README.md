# Ex05 Image Carousel
## Date: 9.12.26

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f1eafa;
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.main {
  text-align: center;
}

h1 {
  color: #76558f;
  font-size: 32px;
  margin-bottom: 8px;
}

.subtitle {
  color: #8e75a2;
  font-size: 15px;
  margin-bottom: 22px;
}

.carousel {
  width: 400px;
  padding: 20px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 5px 20px rgba(100, 70, 130, 0.15);
}

.carousel img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 12px;
}

.buttons {
  display: flex;
  gap: 12px;
  margin-top: 15px;
}

button {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #9572b0;
  color: white;
  font-size: 15px;
  cursor: pointer;
}

button:hover {
  background: #76558f;
}

.count {
  color: #76558f;
  margin-top: 15px;
  font-size: 14px;
}

@media (max-width: 450px) {
  .carousel {
    width: 90vw;
  }
}
```
App.jsx
```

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
```

## OUTPUT
![alt text](mycaro/ima.png)


## RESULT
The program for creating Image Carousel using React is executed successfully.