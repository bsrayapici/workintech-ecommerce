import menImage from "../../assets/men.jpg";
import womenImage from "../../assets/women.jpg";
import accessoriesImage from "../../assets/accessories.jpg";
import kidsImage from "../../assets/kids.jpg";

const EditorsPick = () => {
  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">

        {/* TITLE */}
        <div className="text-center mb-14">
          <h2 className="text-2xl md:text-3xl font-bold">
            EDITOR’S PICK
          </h2>
          <p className="text-gray-500 mt-2">
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* MEN */}
          <div className="relative h-[600px] overflow-hidden group cursor-pointer">
            <img
              src={menImage}
              alt="Men"
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />

            <button className="absolute bottom-6 left-6 bg-white px-6 py-2 text-sm font-semibold shadow-md z-10 transition-transform duration-300 group-hover:-translate-y-1">
              MEN
            </button>
          </div>

          {/* WOMEN */}
            <div className="relative h-[600px] overflow-hidden group cursor-pointer">
                <img
                  src={womenImage}
                  alt="Women"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />

                  <button className="absolute bottom-6 left-6 bg-white px-6 py-2 text-sm font-semibold shadow-md z-10 transition-transform duration-300 group-hover:-translate-y-1">
                       WOMEN
                   </button>
                   </div>

          {/* RIGHT COLUMN */}
          <div className="grid gap-6">

            {/* ACCESSORIES */}
            <div className="relative h-[287px] overflow-hidden group cursor-pointer">
              <img
                src={accessoriesImage}
                alt="Accessories"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />

              <button className="absolute bottom-6 left-6 bg-white px-6 py-2 text-sm font-semibold shadow-md z-10 transition-transform duration-300 group-hover:-translate-y-1">
                ACCESSORIES
              </button>
            </div>

            {/* KIDS */}
            <div className="relative h-[287px] overflow-hidden group cursor-pointer">
              <img
                src={kidsImage}
                alt="Kids"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />

              <button className="absolute bottom-6 left-6 bg-white px-6 py-2 text-sm font-semibold shadow-md z-10 transition-transform duration-300 group-hover:-translate-y-1">
                KIDS
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default EditorsPick;