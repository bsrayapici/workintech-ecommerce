import { useState } from "react";
import heroImage1 from "../../assets/hero.jpg";
import heroImage2 from "../../assets/hero2.jpg";
import heroImage3 from "../../assets/hero3.jpg";
import heroImage4 from "../../assets/slider.png";


const slides = [
      {
        id: 4,
        subtitle: "SUMMER 2020",
        title: "Vita Classic Product",
        secondtitle:"We know how large objects will act, We know how are objects will act, We know",
        price: "$16.48",
        image: heroImage4,
      },
  {
    id: 1,
    subtitle: "SUMMER 2020",
    title: "Vita Classic Product",
    price: "$16.48",
    image: heroImage1,
  },
  {
    id: 2,
    subtitle: "WINTER 2020",
    title: "Modern Street Style",
    price: "$21.99",
    image: heroImage2,
  },
  {
    id: 3,
    subtitle: "SPRING 2020",
    title: "Urban Minimal Look",
    price: "$18.50",
    image: heroImage3,
  },

];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="relative overflow-hidden bg-green-700 text-white">
      {/* TRACK */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full flex items-center px-20 py-24">
            {/* LEFT TEXT */}
            <div className="w-1/2 space-y-6">
              <p className="text-sm tracking-widest">{slide.subtitle}</p>
              <h2 className="text-5xl font-bold">{slide.title}</h2>
              <p className="text-lg">{slide.secondtitle}</p>

              <p className="text-lg">{slide.price}</p>
              <button className="bg-green-500 px-6 py-3 rounded-md font-semibold hover:bg-green-400 transition">
                ADD TO CART
              </button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="w-1/2 flex justify-end">
              <img
                src={slide.image}
                alt={slide.title}
                className="h-[500px] object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      {/* ARROWS */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl"
      >
        ‹
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-3xl"
      >
        ›
      </button>

      {/* PAGINATION */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              current === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;