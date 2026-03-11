import React from "react";
import "./App.css";
import TopHeader from "./components/TopHeader";
import ServiceCard from "./components/ServiceCard";

const App = () => {

  const services = [
    { name: " Service", status: "Running" },
    { name: "Notification Service", status: "Running" },
     { name: "Payment Service", status: "Stopped" },
    { name: "Database Service", status: "Running" }
  ];

  return (
    <div className="container">

      <TopHeader />

      <div className="services">

        {services.map((service, index) => (
          <ServiceCard
            key={index}
            name={service.name}
            status={service.status}
          />
        ))}

      </div>

    </div>
  );
};

export default App;