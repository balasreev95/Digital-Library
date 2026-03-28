import React, { Component } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Library from "./components/Library";
import ResourceDetail from "./components/ResourceDetail";
import DownloadedBooks from "./components/DownloadedBooks";

// ✅ Signup & Feedback (inside components)
import Signup from "./components/Signup";
import Feedback from "./components/Feedback";
import "./App.css";
import Login from "./components/Login";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      downloads: JSON.parse(localStorage.getItem("downloads")) || []
    };
  }

  addDownload = (book) => {
    const exists = this.state.downloads.find(
      (item) => item.id === book.id
    );

    if (!exists) {
      const updated = [...this.state.downloads, book];
      this.setState({ downloads: updated });
      localStorage.setItem("downloads", JSON.stringify(updated));
    }
  };

  removeDownload = (id) => {
    const updated = this.state.downloads.filter(
      (book) => book.id !== id
    );
    this.setState({ downloads: updated });
    localStorage.setItem("downloads", JSON.stringify(updated));
  };

  render() {
    return (
      <>
        {/* Navbar always visible */}
        <Navbar count={this.state.downloads.length} />

        <Routes>
          {/* Home */}
          <Route path="/" element={<Library />} />

          {/* Resource Detail */}
          <Route
            path="/resource/:id"
            element={
              <ResourceDetail addDownload={this.addDownload} />
            }
          />

          {/* Downloaded */}
          <Route
            path="/downloaded"
            element={
              <DownloadedBooks
                downloads={this.state.downloads}
                removeDownload={this.removeDownload}
              />
            }
          />

          {/* ✅ FIXED ROUTES */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/feedback" element={<Feedback />} />
           <Route path="/login" element={<Login />} />
        </Routes>
       
      </>
    );
  }
}

export default App;