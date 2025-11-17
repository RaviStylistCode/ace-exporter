import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Sample product data
const products = [
  {
    title: "Phool Makhana (Foxnut)",
    description:
      "Premium quality Makhana, carefully processed and exported worldwide.",
    img: "https://images.unsplash.com/photo-1710421576768-ff985fa63b60?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Spices",
    description:
      "Authentic Indian spices ensuring aroma, flavor, and quality in every grain.",
    img: "https://images.unsplash.com/photo-1529517986296-847580704921?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHNwaWNlc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Cereals",
    description:
      "High-quality cereals, processed and packed to preserve freshness.",
    img: "https://images.unsplash.com/photo-1502747220144-846486e80891?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNlcmVhbHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Oats",
    description:
      "Healthy and organic oats, perfect for nutritious meals and snacks.",
    img: "https://images.unsplash.com/photo-1586810512929-6b8659fde098?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8b2F0c3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Dry Fruits",
    description:
      "Premium quality dry fruits, carefully selected and packed for export.",
    img: "https://images.unsplash.com/photo-1722886705787-4b8d676309fa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RHJ5JTIwZnJ1aXRzfGVufDB8fDB8fHww",
  },
];

const Productslider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    fade: true,
  };

  return (
    <section className="bg-gray-50 py-16 ">
      <div className=" mx-auto text-center">


        <Slider {...settings}>
          {products.map((product, index) => (
            <div key={index} className="relative">
              {/* Image */}
              <img
                src={product.img}
                alt={product.title}
                className="w-full md:h-[70vh] object-cover rounded-2xl shadow-lg"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-transparent bg-opacity-40 rounded-2xl flex flex-col justify-end p-6">
                <div className="bg-black rounded-lg bg-opacity-90 hidden md:block">

                <h3 className="text-2xl md:text-3xl font-bold  text-white mb-2">
                  {product.title}
                </h3>
                <p className="text-white text-sm  md:text-base">
                  {product.description}
                </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Productslider;
