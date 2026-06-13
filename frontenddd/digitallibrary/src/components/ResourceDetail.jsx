import { useParams } from "react-router-dom";

import { useEffect, useState } from "react";

import API from "../services/api";

function ResourceDetail() {

  const { id } = useParams();

  const [book, setBook] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    API.get(`/books/${id}`)

      .then((response) => {

        setBook(response.data);

        setLoading(false);

      })

      .catch((error) => {

        console.log(error);

        setLoading(false);

      });

  }, [id]);



  if (loading) {

    return <h2 className="message">Loading...</h2>;
  }


  if (!book) {

    return <h2 className="message">Book not found.</h2>;
  }


  return (

    <div className="detail-container">

      <h2>
        {book.title}
      </h2>

      <img
        src={
          book.image ||
          "https://images.unsplash.com/photo-1512820790803-83ca734da794"
        }
        alt={book.title}
        className="detail-image"
      />

      <p>

        <strong>Author:</strong>
        {" "}
        {book.author}

      </p>

      <p>

        <strong>Category:</strong>
        {" "}
        {book.category}

      </p>

      <p>

        <strong>Availability:</strong>
        {" "}
        {book.availability
          ? "Available"
          : "Not Available"}

      </p>

      <div className="book-content">

        <h3>
          Summary
        </h3>

        <p>
          {book.summary}
        </p>

      </div>

    </div>
  );
}

export default ResourceDetail;