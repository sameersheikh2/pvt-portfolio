import React from "react";
import { data } from "../data";

const Services = ({ id = "" }) => {
  const services = Object.keys(data.services).flatMap((category) =>
    data.services[category].map((service) => ({
      title: service.name,
      description: service.description,
    })),
  );

  const getImage = (title) => {
    if (title.includes("Lead and Contact")) return "/contact-enrich.jpg";
    if (title.includes("Third Party Data Cleaning"))
      return "/data-cleaning.jpg";
    if (title === "Salesforce") return "/salesforce.jpg";
    if (title === "Data Entry") return "/data-entry.jpg";
    return null;
  };

  return (
    <section id={id} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const image = getImage(service.title);
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                {image && (
                  <img
                    src={image}
                    alt={service.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
