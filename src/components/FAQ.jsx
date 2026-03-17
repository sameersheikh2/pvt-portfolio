import React, { useState } from "react";

const FAQ = ({ id = "" }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What sort of data can you find?",
      answer:
        "We can find a wide range of B2B data, including contact information, company details, and market insights.",
    },
    {
      question:
        "How do you leverage tech and AI in your data acquisition processes?",
      answer:
        "We combine human research with AI tools to ensure accuracy and efficiency in data collection.",
    },
    {
      question: "How many researchers do I need?",
      answer:
        "Our team acts as an extension, so you may not need additional researchers on your side.",
    },
    {
      question: "Do you do one-off projects?",
      answer:
        "Yes, we offer both ongoing services and one-off projects tailored to your needs.",
    },
    {
      question: "Can you help us maintain our CRM?",
      answer:
        "Absolutely, our CRM data health and hygiene services keep your data clean and updated.",
    },
    {
      question:
        "How are your services different from tools like ZoomInfo or Cognism?",
      answer:
        "I provide custom, tailored solutions that go beyond one-size-fits-all tools.",
    },
    {
      question: "Do you comply with data regulations?",
      answer:
        "Yes, we adhere to all relevant data privacy and compliance standards.",
    },
    {
      question: "How quickly can we get started?",
      answer:
        "We can begin projects within days, depending on the scope and requirements.",
    },
  ];

  return (
    <section id={id} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          FAQs
        </h2>
        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span
                    className={`transform transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""}`}
                  >
                    ▼
                  </span>
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="px-6 pb-6 text-gray-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
