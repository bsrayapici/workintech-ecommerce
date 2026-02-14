import heroImage from "../../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="relative w-full h-[600px] text-white overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <img
        src={heroImage}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* OVERLAY (isteğe bağlı okunabilirlik için) */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-6 h-full flex items-center">
        <div className="max-w-xl">
          <p className="uppercase tracking-wider text-sm mb-4">
            Summer 2020
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            NEW COLLECTION
          </h1>

          <p className="text-lg mb-8">
            We know how large objects will act, but things on a small scale.
          </p>

          <button className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded font-semibold">
            SHOP NOW
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;