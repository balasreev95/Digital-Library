import React, { Component } from "react";
import { libraryData } from "../data";
import ResourceCard from "./ResourceCard";

class Library extends Component {
  constructor(props) {
    super(props);
    this.state = {
      resources: [],
      search: "",
      loading: true
    };
  }

  componentDidMount() {
    // Simulate async loading
    setTimeout(() => {
      this.setState({
        resources: libraryData,
        loading: false
      });
    }, 1000);
  }

  handleSearch = (e) => {
    this.setState({ search: e.target.value });
  };

  render() {
    const { resources, search, loading } = this.state;

    const filtered = resources.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div className="container">
        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={this.handleSearch}
        />

        {loading ? (
          <h2>Loading...</h2>
        ) : (
          <div className="grid">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <ResourceCard key={item.id} resource={item} />
              ))
            ) : (
              <h3>No resources found</h3>
            )}
          </div>
        )}
      </div>
    );
  }
}

export default Library;