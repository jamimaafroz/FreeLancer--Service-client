import React from "react";

const PopularCategories = () => {
  const categories = [
    { name: "Web & Mobile Development", icon: "💻" },
    { name: "Graphic Design", icon: "🎨" },
    { name: "Content Writing", icon: "✍️" },
    { name: "Digital Marketing", icon: "📣" },
    { name: "Virtual Assistant", icon: "🧑‍💼" },
    { name: "Video Editing", icon: "🎬" },
  ];
  return (
    <div>
      <section className="py-10 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Popular Categories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 hover:scale-105 transform text-center cursor-pointer"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-lg font-semibold">{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PopularCategories;
