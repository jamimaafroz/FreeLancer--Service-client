import React from "react";

const PopularCategories = () => {
  const categories = [
    {
      name: "Web & Mobile Development",
      image: "https://i.ibb.co/vxRnQDHP/undraw-building-a-website-1wrp.png",
    },
    {
      name: "Graphic Design",
      image: "https://i.ibb.co/h1mJ2VHY/undraw-designer-efwz-1.png",
    },
    {
      name: "Content Writing",
      image: "https://i.ibb.co/3yMQfzDL/undraw-creative-flow-t3kz.png",
    },
    {
      name: "Digital Marketing",
      image: "https://i.ibb.co/GfbQHS8H/undraw-data-trends-kv5v.png",
    },
    {
      name: "Virtual Assistant",
      image: "https://i.ibb.co/Q2Qr1mY/undraw-ai-voice-interface-7uqq.png",
    },
    {
      name: "Video Editing",
      image: "https://i.ibb.co/zV4Pyh0y/undraw-video-tutorial-lgts.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Popular Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 hover:scale-105 transform text-center cursor-pointer"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-20 h-20 mx-auto mb-4 object-contain"
              />
              <h3 className="text-lg font-semibold">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;
