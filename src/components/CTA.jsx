const CTA = ({ id = "" }) => {
  return (
    <section id={id} className="py-20 bg-blue-600 text-white text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to get started?
        </h2>
        <p className="text-lg mb-8">
          Let's talk about how I can help you build modern, responsive web
          experiences.
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100">
          Speak to us
        </button>
      </div>
    </section>
  );
};

export default CTA;
