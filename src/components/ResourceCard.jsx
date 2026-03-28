import React, { Component } from "react";
import { Link } from "react-router-dom";

class ResourceCard extends Component {
  render() {
    const { resource } = this.props;

    return (
      <div className="card">
        <h3>{resource.title}</h3>
        <p>{resource.author}</p>
        <Link to={`/resource/${resource.id}`}>View Details</Link>
      </div>
    );
  }
}

export default ResourceCard;