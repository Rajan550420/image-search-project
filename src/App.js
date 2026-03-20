import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);

  const searchImages = async () => {
    if (!query) return;

    const res = await axios.get(
      `https://api.unsplash.com/search/photos?query=${query}&client_id=krsrmipr1KR5kOBEmlqgj3MKVvRHZtqKEhF2GprDD70`
    );

    setImages(res.data.results);
  };

  return (
    <div className="app">
      <h1>Image Search App</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search images..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchImages}>Search</button>
      </div>

      {/* Image List */}
      <div className="image-list">
        {images.map((img) => (
          <div key={img.id} className="image-card">
            <img src={img.urls.small} alt="img" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;