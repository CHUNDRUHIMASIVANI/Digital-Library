import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function ResourceCard({ resource }) {

  const [bookmarked, setBookmarked] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [progress, setProgress] = useState(0);

  // Load bookmark and wishlist
  useEffect(() => {

    const bookmarks = JSON.parse(
      localStorage.getItem("bookmarks") || "[]"
    );

    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    setBookmarked(
      bookmarks.includes(resource._id)
    );

    setWishlisted(
      wishlist.includes(resource._id)
    );

  }, [resource._id]);

  // Load reading progress
  useEffect(() => {

    const savedProgress = JSON.parse(
      localStorage.getItem("progress") || "{}"
    );

    setProgress(
      savedProgress[resource._id] || 0
    );

  }, [resource._id]);

  // Toggle Bookmark
  const toggleBookmark = () => {

    let bookmarks = JSON.parse(
      localStorage.getItem("bookmarks") || "[]"
    );

    if (bookmarks.includes(resource._id)) {

      bookmarks = bookmarks.filter(
        (id) => id !== resource._id
      );

      setBookmarked(false);

    } else {

      bookmarks.push(resource._id);

      setBookmarked(true);

    }

    localStorage.setItem(
      "bookmarks",
      JSON.stringify(bookmarks)
    );
  };

  // Toggle Wishlist
  const toggleWishlist = () => {

    let wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    if (wishlist.includes(resource._id)) {

      wishlist = wishlist.filter(
        (id) => id !== resource._id
      );

      setWishlisted(false);

    } else {

      wishlist.push(resource._id);

      setWishlisted(true);

    }

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
  };

  // Update Reading Progress
  const updateProgress = (value) => {

    const savedProgress = JSON.parse(
      localStorage.getItem("progress") || "{}"
    );

    savedProgress[resource._id] = value;

    localStorage.setItem(
      "progress",
      JSON.stringify(savedProgress)
    );

    setProgress(value);

  };

  return (

    <div className="card">

      <img
        src={
          resource.image ||
          "https://images.unsplash.com/photo-1512820790803-83ca734da794"
        }
        alt={resource.title}
        className="book-image"
      />

      <h3>{resource.title}</h3>

      <p>
        <strong>Author:</strong> {resource.author}
      </p>

      <p>
        <strong>Category:</strong> {resource.category}
      </p>

      <p>
        <strong>Description:</strong> {resource.description}
      </p>

      <div className="card-actions">

        <button onClick={toggleBookmark}>
          {bookmarked ? "⭐ Bookmarked" : "☆ Bookmark"}
        </button>

        <button onClick={toggleWishlist}>
          {wishlisted ? "❤️ Wishlisted" : "🤍 Wishlist"}
        </button>

      </div>

      <div className="progress-section">

        <label>
          Progress: {progress}%
        </label>

        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) =>
            updateProgress(Number(e.target.value))
          }
        />

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${progress}%`
            }}
          ></div>

        </div>

      </div>

      <Link to={`/library/${resource._id}`}>
        View Details
      </Link>

    </div>

  );

}

export default ResourceCard;