import React from "react";

const ValueProps = ({ id = "" }) => {
  return (
    <section id={id} className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-xl font-bold mb-4">Why choose us</h2>
        <h2 className="text-3xl md:text-[3rem] font-bold mb-8">
          An extension of your team
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          We provide global data services that act as a seamless extension of
          your operations, offering access to unique human-curated data sources,
          maintaining CRM data integrity, and building custom data flows
          tailored to your B2B needs.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
          <div className="bg-blue-100 p-6 rounded-lg max-w-sm">
            <h3 className="text-xl font-semibold mb-2">
              Data sources only humans can find
            </h3>
            <p className="text-gray-600">
              Leverage unique, human-curated data sources for unparalleled
              insights.
            </p>
          </div>
          <div className="bg-blue-100 p-6 rounded-lg max-w-sm">
            <h3 className="text-xl font-semibold mb-2">
              Fight chronic CRM data decay
            </h3>
            <p className="text-gray-600">
              Maintain clean, accurate CRM data to prevent decay and improve
              performance.
            </p>
          </div>
          <div className="bg-blue-100 p-6 rounded-lg max-w-sm">
            <h3 className="text-xl font-semibold mb-2">
              A custom data flow built for you
            </h3>
            <p className="text-gray-600">
              Tailored data workflows designed to meet your specific business
              needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
