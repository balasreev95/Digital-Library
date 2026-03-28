import React from "react";
import { Link } from "react-router-dom";

function Navbar({ count }) {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>📚 Digital Library</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">
          🏠 Home
        </Link>

        <Link style={styles.link} to="/downloaded">
          📥 Downloaded ({count})
        </Link>

        <Link style={styles.link} to="/signup">
          📝 Signup
        </Link>

        <Link style={styles.link} to="/feedback">
          💬 Feedback

        </Link>
        <Link to="/login" className="nav-item">
  🔐 Login
</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "#2c3e90",
    padding: "15px 30px",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logo: {
    margin: 0
  },
  links: {
    display: "flex",
    gap: "20px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px"
  }
};

export default Navbar;