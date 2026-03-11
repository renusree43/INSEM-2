import React from "react";

const ServiceCard = ({ name, status }) => {

  const statusClass = status === "Running" ? "running" : "stopped";

  return (
    <div className="card">

      <h3>{name}</h3>

      <p>
        Status:
        <span className={statusClass}>
          {status}
        </span>
      </p>

    </div>
  );
};

export default ServiceCard;