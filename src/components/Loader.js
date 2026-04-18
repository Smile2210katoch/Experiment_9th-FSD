import React from "react";

function Loader() {
  return (
    <div className="d-flex justify-content-center align-items-center mt-5">
      <div className="spinner-border text-primary" role="status"></div>
      <span className="ms-2">Loading...</span>
    </div>
  );
}

export default Loader;