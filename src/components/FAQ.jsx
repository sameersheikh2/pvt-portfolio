import React from "react";

const FAQ = () => {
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
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          FAQs
        </h2>
        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-6 bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
