import React, { Component } from "react";
import { Link } from "react-router-dom";

class DownloadedBooks extends Component {
  render() {
    const { downloads, removeDownload } = this.props;

    return (
      <div className="container">
        <h2>Downloaded Books</h2>

        {downloads.length === 0 ? (
          <h3>No books downloaded yet.</h3>
        ) : (
          <div className="grid">
            {downloads.map((book) => (
              <div className="card" key={book.id}>
                <h3>{book.title}</h3>
                <p>{book.author}</p>

                <Link to={`/resource/${book.id}`}>
                  View Details
                </Link>

                <br /><br />

                <button
                  onClick={() => removeDownload(book.id)}
                  style={{
                    padding: "5px 10px",
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
}

export default DownloadedBooks;