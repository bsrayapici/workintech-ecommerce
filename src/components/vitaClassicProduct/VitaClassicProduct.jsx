import sliderImage from "../../assets/slider-2.png";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PromoSlider = () => {
  return (
    <section className="relative bg-[#2D8F6F] text-white overflow-hidden">

      {/* INNER CONTAINER */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-20">

        <div className="grid md:grid-cols-2 items-center gap-10">

          {/* LEFT CONTENT */}
          <div className="space-y-6">
            <p className="uppercase tracking-wider text-sm opacity-80">
              Summer 2020
            </p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Vita Classic Product
            </h2>

            <p className="text-white/80 max-w-md">
              We know how large objects will act, We know how are objects will act, We know
            </p>

            <div className="flex items-center gap-6">
              <span className="text-xl font-semibold">$16.48</span>
              <button className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded font-semibold transition">
                ADD TO CART
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src={sliderImage}
              alt="Promo Product"
              className="w-full max-w-[500px] mx-auto"
            />
          </div>

        </div>
      </div>

      {/* LEFT ARROW */}
      <button className="absolute left-6 top-1/2 -translate-y-1/2 text-white opacity-70 hover:opacity-100 transition">
        <ChevronLeft size={32} />
      </button>

      {/* RIGHT ARROW */}
      <button className="absolute right-6 top-1/2 -translate-y-1/2 text-white opacity-70 hover:opacity-100 transition">
        <ChevronRight size={32} />
      </button>

      {/* PAGINATION BAR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        <div className="w-10 h-1 bg-white/40"></div>
        <div className="w-10 h-1 bg-white"></div>
      </div>

    </section>
  );
};

export default PromoSlider;