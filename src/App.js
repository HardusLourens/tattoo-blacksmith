import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [imageURL, setImage] = useState("");
  const [style, setStyle] = useState("blackwork");
  const [size, setSize] = useState("medium");
  const [isLoading, setIsLoading] = useState(false);

  const styles = {
    blackwork: "Blackwork (Bold, High Contrast)",
    neotraditional: "Neo-Traditional (Bold with Refined Details)",
    japanese: "Japanese (Irezumi)",
    minimalist: "Minimalist (Fine Line)",
    illustrative: "Illustrative (Artistic, Detailed)"
  };

  const sizes = {
    small: "Small (2-3 inches)",
    medium: "Medium (4-6 inches)",
    large: "Large (7+ inches)"
  };

  const createImage = async () => {
    if (!prompt.trim()) {
      alert("Please enter a design description");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post("/create", {
        prompt,
        style,
        size
      });
      setImage(response.data);
    } catch (error) {
      console.error("Error creating image:", error);
      alert("Error generating design. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setPrompt(e.target.value);
  };

  const downloadImage = () => {
    const link = document.createElement("a");
    link.href = imageURL;
    link.download = `tattoo_design_${style}_${size}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="form">
          <h1>AI Tattoo Design Generator</h1>
          <p className="subtitle">Create custom tattoo designs in various styles</p>

          <div className="input-group">
            <label htmlFor="prompt">Design Description</label>
            <textarea
              id="prompt"
              onChange={handleChange}
              placeholder="Describe your tattoo design (e.g., 'A Japanese dragon with cherry blossoms')"
              value={prompt}
              rows="3"
            />
          </div>

          <div className="options-container">
            <div className="style-selector">
              <label htmlFor="style">Tattoo Style</label>
              <select
                id="style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              >
                {Object.entries(styles).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="size-selector">
              <label htmlFor="size">Design Size</label>
              <select
                id="size"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                {Object.entries(sizes).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            onClick={createImage}
            disabled={isLoading}
            className={isLoading ? "loading" : ""}
          >
            {isLoading ? "Generating..." : "Generate Design"}
          </button>
        </div>

        {imageURL && (
          <div className="image-container">
            <img src={imageURL} alt={prompt} />
            <div className="button-group">
              <button className="download-btn" onClick={downloadImage}>
                Download Design
              </button>
              <button
                className="regenerate-btn"
                onClick={createImage}
                disabled={isLoading}
              >
                Generate Another
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
