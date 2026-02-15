import promoImage from "../../assets/promo.png";

const PromoSection = () => {
  return (
    <section className="bg-white py-6">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

          {/* TEXT (mobilde üstte) */}
          <div className="space-y-6 order-1 md:order-2 text-center md:text-left">

            <p className="text-sm text-gray-400 tracking-widest uppercase">
              Summer 2020
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
              Part of the Neural Universe
            </h2>

            <p className="text-gray-500 max-w-md mx-auto md:mx-0">
              We know how large objects will act, but things on a small scale.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-blue-500 text-white px-6 py-3 text-sm font-medium rounded hover:bg-blue-600 transition">
                BUY NOW
              </button>

              <button className="border border-blue-500 text-blue-500 px-6 py-3 text-sm font-medium rounded hover:bg-blue-500 hover:text-white transition">
                Learn More
              </button>
            </div>

          </div>

          {/* IMAGE (mobilde altta) */}
          <div className="order-2 md:order-1">
            <img
              src={promoImage}
              alt="Promo"
              className="w-full object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default PromoSection;