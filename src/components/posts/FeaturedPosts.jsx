import post1 from "../../assets/post1.jpg";
import post2 from "../../assets/post2.jpg";
import post3 from "../../assets/post3.jpg";

const posts = [
  {
    id: 1,
    image: post1,
    title: "Loudest à la Madison #1 (L'integral)",
    description:
      "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
  },
  {
    id: 2,
    image: post2,
    title: "Loudest à la Madison #1 (L'integral)",
    description:
      "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
  },
  {
    id: 3,
    image: post3,
    title: "Loudest à la Madison #1 (L'integral)",
    description:
      "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
  },
];

const FeaturedPosts = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-[1200px] mx-auto px-4">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-blue-500 text-sm font-semibold mb-2">
            Practice Advice
          </p>
          <h2 className="text-3xl font-bold mb-3">
            Featured Posts
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Problems trying to resolve the conflict between
            the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition duration-300"
            >
              {/* IMAGE */}
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[240px] object-cover"
                />

                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs px-3 py-1 rounded">
                  NEW
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <p className="text-xs text-gray-400 mb-2">
                  Google · Trending · New
                </p>

                <h3 className="font-semibold text-lg mb-3">
                  {post.title}
                </h3>

                <p className="text-gray-500 text-sm mb-4">
                  {post.description}
                </p>

                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>22 April 2021</span>
                  <span>10 comments</span>
                </div>

                <button className="mt-4 text-blue-500 text-sm font-medium hover:underline">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedPosts;