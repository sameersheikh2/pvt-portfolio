const Hero = ({ id }) => {
  return (
    <section
      id={id}
      className="py-20 pt-20 px-6 bg-linear-to-r from-blue-50 to-transparent"
    >
      <div className="container mx-auto flex items-center">
        <div className="w-1/2 pr-8 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Go-to-Market Data Services for B2B teams
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl">
            B2B go-to-market teams that have data acquisition, strategy and
            hygiene requirements. RevOps, Sales, Marketing, DataOps,
            Partnerships.
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700">
            View Portfolio
          </button>
        </div>
        <div className="w-1/2">
          <img
            src="/hero.jpg"
            alt="Hero"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
