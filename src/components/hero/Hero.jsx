const Hero = () => {
  return (
    <section className="bg-[#23A6F0] text-white py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left: Text */}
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

          {/* Right: Image placeholder */}
          <div className="w-full md:w-[420px]">
            <div className="h-[260px] md:h-[360px] rounded bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;