import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      title: "Post a Task",
      description: "Describe what you need done in detail.",
      icon: "📝",
    },
    {
      title: "Get Proposals",
      description: "Freelancers will bid on your task.",
      icon: "📩",
    },
    {
      title: "Choose & Work",
      description: "Hire the best fit and collaborate easily.",
      icon: "🤝",
    },
    {
      title: "Secure Payment",
      description: "Only pay when the job is done right.",
      icon: "💳",
    },
  ];
  return (
    <div className="max-w-7xl mx-auto">
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">How It Works</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button className="bg-[#50C878] hover:bg-[rgb(27,77,62)] text-white px-6 py-3 rounded-full text-lg shadow-lg transition">
              Start Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
