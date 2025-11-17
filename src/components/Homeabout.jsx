import React, { useEffect, useState } from "react";
import aboutImg from "../assets/nehasi.webp"; // 👉 replace with your actual image

const Homeabout = () => {
  const [years, setYears] = useState(0);
  const [products, setProducts] = useState(0);
  const [exported, setExported] = useState(0);

  // simple counter animation
  useEffect(() => {
    let yearsCount = 0;
    let productsCount = 0;
    let exportedCount = 0;

    const interval = setInterval(() => {
      if (yearsCount < 14) yearsCount++;
      if (productsCount < 115) productsCount += 5;
      if (exportedCount < 58) exportedCount += 2;

      setYears(yearsCount);
      setProducts(productsCount);
      setExported(exportedCount);

      if (yearsCount >= 14 && productsCount >= 115 && exportedCount >= 58)
        clearInterval(interval);
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
      <section className="w-full bg-gradient-to-b  from-white via-gray-50 p-8 to-gray-100 py-12 px-4 sm:px-8 md:px-14">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Left Image */}
        <div className="w-full flex justify-center">
          <img
            src={aboutImg}
            alt="About Nehashi International"
            className="rounded-2xl shadow-md w-[90%] sm:w-[80%] lg:w-[80%] xl:w-[85%] object-cover hover:scale-[1.03] transition-transform duration-500"
          />
        </div>

        {/* Right Content */}
        <div className="space-y-5">
        <div className="flex items-center gap-2 select-none">
          <div className="bg-green-700 text-white font-bold text-xl md:text-2xl px-3 py-1 rounded-xl shadow-lg tracking-wide">
            ACE
          </div>
          <p className="text-lg md:text-xl font-semibold text-gray-700 leading-5">
            <span className="block">Ace Exporter</span>
            <span className="text-xs text-gray-500">Premium Export House</span>
          </p>
        </div>

          <p className="text-gray-600 text-base text-justify md:text-md leading-relaxed">
            <strong>Ace Exporter</strong>, founded in <strong>2016</strong>,
            is a leading exporter delivering high-quality products that meet evolving
            global demands. We specialize in <strong>Dry Fruits, Cereals, Spices, Nuts,
            Fresh Fruits</strong>, and <strong>Vegetables</strong>, serving international
            markets with unmatched excellence.
          </p>

          <p className="text-gray-600 text-base text-justify md:text-md leading-relaxed">
            Our flagship product, <strong>Phool Makhana (Foxnut)</strong>, is known for
            its premium quality. From cultivation to packaging and export, our team
            ensures perfection at every stage.
          </p>

          <p className="text-gray-600 text-base text-justify md:text-md leading-relaxed">
            We aim to build a global reputation for excellence by maintaining world-class
            standards and innovation in organic exports.
          </p>

          {/* Counters */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-6 text-center">
            <div className="bg-white shadow rounded-xl p-4 sm:p-6 hover:shadow-lg transition-all">
              <h3 className="text-3xl sm:text-4xl font-bold text-amber-600">{years}+</h3>
              <p className="text-gray-700 font-medium mt-1 text-sm sm:text-base">
                Years Experience
              </p>
            </div>

            <div className="bg-white shadow rounded-xl p-4 sm:p-6 hover:shadow-lg transition-all">
              <h3 className="text-3xl sm:text-4xl font-bold text-amber-600">{products}+</h3>
              <p className="text-gray-700 font-medium mt-1 text-sm sm:text-base">
                Product Range
              </p>
            </div>

            <div className="bg-white shadow rounded-xl p-4 sm:p-6 hover:shadow-lg transition-all">
              <h3 className="text-3xl sm:text-4xl font-bold text-amber-600">{exported}+</h3>
              <p className="text-gray-700 font-medium mt-1 text-sm sm:text-base">
                Products Exported
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Homeabout;
