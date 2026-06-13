import React from "react";

import Navbar from "../components/Navbar";

import SearchBar from "../components/SearchBar";

import ResourceCard from "../components/ResourceCard";

import { resources } from "../data/resources";

function Library() {

  return (

    <div className="page">

      <Navbar />

      <h1 className="page-title">

        Library Resources

      </h1>

      <SearchBar />

      <div className="library-grid">

        {resources.map((resource) => (

          <ResourceCard
            key={resource.id}
            resource={resource}
          />

        ))}

      </div>

    </div>

  );

}

export default Library;