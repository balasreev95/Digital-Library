import React, { Component } from "react";
import { libraryData } from "../data";

class ResourceDetail extends Component {

  getBookId() {
    const path = window.location.pathname;
    const parts = path.split("/");
    return parseInt(parts[parts.length - 1]);
  }

  render() {
    const id = this.getBookId();

    const resource = libraryData.find(
      (item) => item.id === id
    );

    if (!resource) {
      return (
        <div className="detail">
          <h2>Book Not Found</h2>
        </div>
      );
    }

    return (
      <div className="detail">
        {/* Back Button */}
        <button onClick={() => window.history.back()}>
          ⬅ Back to Library
        </button>

        {/* Book Title */}
        <h2>{resource.title}</h2>

        {/* Book Image */}
        <img
          src={resource.image}
          alt={resource.title}
          style={{
            width: "200px",
            height: "300px",
            objectFit: "cover",
            margin: "20px 0",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
          }}
        />

        {/* Book Details */}
        <p><strong>Author:</strong> {resource.author}</p>
        <p><strong>Year:</strong> {resource.year}</p>
        <p><strong>Publisher:</strong> {resource.publisher}</p>
        <p><strong>Category:</strong> {resource.category}</p>

        <h3>Description</h3>
        <p>{resource.description}</p>

        {/* Chapters if available */}
        {resource.chapters && (
          <>
            <h3>Chapters Covered</h3>
            <ul>
              {resource.chapters.map((chapter, index) => (
                <li key={index}>{chapter}</li>
              ))}
            </ul>
          </>
        )}

        {/* Download Button */}
        <br />
        <button
          onClick={() => this.props.addDownload(resource)}
          style={{
            padding: "10px 20px",
            background: "#1e3a8a",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Download Book
        </button>
      </div>
    );
  }
}

export default ResourceDetail;