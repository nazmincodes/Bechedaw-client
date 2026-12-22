type Category = {
  _id?: string;
  name: string;
  image: string;
  count: string;
};

type CategoriesProps = {
  dark: boolean;
  selectedCategory: string;
  setSelectedCategory: (id: string) => void;
};

const categories: Category[] = [
  {
    name: "Electronics",
    _id: "6b23949112816eaa81a8c1f7",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
    count: "Explore Electronics",
  },
  {
    name: "Fashion",
    _id: "6b2a90200f601e8ac2a8b4b3",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    count: "Explore Fashion",
  },
  {
    name: "Home & Living",
    _id: "6b2a902b0f601e8ac2a8b4b4",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
    count: "Explore Home Products",
  },
  {
    name: "Sports",
    _id: "6b2a903c0f601e8ac2a8b4b6",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
    count: "Explore Sports",
  },
  {
    name: "Vehicles",
    _id: "6b2a90330f601e8ac2a8b4b5",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600",
    count: "Explore Vehicles",
  },
  {
    name: "Books",
    _id: "6b2a90440f601e8ac2a8b4b7",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600",
    count: "Explore Books",
  },
];

export default function Categories({
  dark,
  selectedCategory,
  setSelectedCategory,
}: CategoriesProps) {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-5 py-20">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-violet-600">
            Explore Collections
          </p>

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Shop by Category
          </h2>

          <p
            className={`mt-3 text-sm ${dark ? "text-gray-400" : "text-gray-500"
              }`}
          >
            Find exactly what you need.
          </p>
        </div>

        <a href="#products" className="text-sm font-bold text-violet-600">
          Explore All →
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.name}
            onClick={() => {
              setSelectedCategory(category._id || "");

              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className={`group relative h-64 cursor-pointer overflow-hidden rounded-2xl ${selectedCategory === category._id && category._id
              ? "ring-4 ring-violet-600"
              : ""
              }`}
          >
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            <div className="absolute bottom-0 p-5 text-white">
              <h3 className="text-lg font-bold">{category.name}</h3>

              <p className="mt-1 text-xs text-gray-200">
                {category.count}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={() => {
            setSelectedCategory("");

            document.getElementById("products")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
          className="rounded-full bg-purple-600 px-6 py-3 text-white transition hover:bg-purple-700"
        >
          View All Products
        </button>
      </div>
    </section>
  );
}