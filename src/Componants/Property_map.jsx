import React from "react";
import "../Componants/Property_map.css";
import Navbar from "./Navbar";
import search from "../Assets/search.svg";
import filter from "../Assets/filter.svg";
import map from "../Assets/map.svg";

function Property_map() {
  return (
    <>
      <Navbar />
      <div className="property-map-main">
        <div className="d-flex align-items-end justify-content-between">
          <div className="fw-bold">Property Map View</div>
          <div className="d-flex">
            <button
              type="button"
              class="btn-Search-location btn btn-outline-secondary"
            >
              <img src={search} alt="" className="me-2 ps-2" />
              Search location
            </button>
            <button type="button" class="btn-Filter btn">
              <img src={filter} alt="" className="me-2" />
              Filter
            </button>
          </div>
        </div>
        <div className="map-container">
          <div>
            <img src={map} alt="" />
            <p className="mt-2">
              Interactive Property Map <br /> GIS integration showing all your
              registered properties <br /> Map visualization coming soon
            </p>
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <div className="map-card">
            <p>Plaza Hotel Lagos <br /> Victoria Island, Lagos</p>
            <div className="map-certified">certified</div>
            <p className="map-small-text">6.4281° N, 3.4219° E</p>
          </div>
          <div className="map-card">
            <p>Meridian Shopping Mall <br />Abuja Central</p>
            <div className="map-certified">certified</div>
            <p className="map-small-text">9.0765° N, 7.3986° E</p>
          </div>
          <div className="map-card">
            <p>Tech Park Office Complex <br /> Ikeja, Lagos</p>
            <div className="map-pending">pending</div>
            <p className="map-small-text">6.4281° N, 3.4219° E</p>
          </div>
        </div>
        
      </div>
    </>
  );
}
export default Property_map;
