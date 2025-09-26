import React from "react";

const Hero = () => {
  const features = [
    {
      title: "Exceptional",
      subtitle: "Exceptional Quality",
      description:
        "Strict quality control procedures enable us to deliver flawless products.",
    },
    {
      title: "Safe",
      subtitle: "100% Safe Products",
      description:
        "Free from any banned substance or side effects when consumed as advised.",
    },
    {
      title: "Effective",
      subtitle: "Cost Effective",
      description:
        "We aim to deliver world-class products at the best price with zero compromise on results.",
    },
    {
      title: "Solution",
      subtitle: "One Stop Solution",
      description:
        "Wide variety of products enables the customer to find everything under one roof.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-t-4 border-primary"
            >
              <h3 className="text-xl font-bold text-primary mb-2">
                {feature.title}
              </h3>
              <h4 className="text-lg font-semibold mb-3 text-gray-800">
                {feature.subtitle}
              </h4>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
