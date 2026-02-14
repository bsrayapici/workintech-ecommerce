import product1 from "../../assets/product1.jpg";
import product2 from "../../assets/product2.jpg";
import product3 from "../../assets/product3.jpg";
import product4 from "../../assets/product4.jpg";
import product5 from "../../assets/product5.jpg";
import product6 from "../../assets/product6.jpg";
import product7 from "../../assets/product7.jpg";
import product8 from "../../assets/product8.jpg";



const products = [
  { id: 1, image: product1 },
  { id: 2, image: product2 },
  { id: 3, image: product3 },
  { id: 4, image: product4 },
  { id: 5, image: product5 },
  { id: 6, image: product6 },
  { id: 7, image: product7 },
  { id: 8, image: product8 },
];

const BestSeller = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">

        {/* TITLE AREA */}
        <div className="text-center mb-16">
          <p className="text-sm text-gray-500 uppercase tracking-wide">
            Featured Products
          </p>

          <h2 className="text-3xl font-bold mt-2">
            BESTSELLER PRODUCTS
          </h2>

          <p className="text-gray-500 mt-3">
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
            >
              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt="Product"
                  className="w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="text-center mt-6 space-y-2">

                <h3 className="font-semibold">
                  Graphic Design
                </h3>

                <p className="text-sm text-gray-500">
                  English Department
                </p>

                <div className="flex justify-center gap-2 text-sm">
                  <span className="text-gray-400 line-through">
                    $16.48
                  </span>
                  <span className="text-green-600 font-semibold">
                    $6.48
                  </span>
                </div>

                {/* COLOR DOTS */}
                <div className="flex justify-center gap-2 mt-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                  <span className="w-3 h-3 rounded-full bg-black"></span>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default BestSeller;