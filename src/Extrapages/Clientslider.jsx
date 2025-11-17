import React from "react";
import Slider from "react-slick";
/* Slick Carousel CSS */
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


// Sample client data
const clients = [
  {
    name: "Ravi Kumar",
    comment:
      "Nehashi International always delivers high-quality products. Truly professional and reliable!",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Priya Sharma",
    comment:
      "Excellent service and authentic products. I highly recommend them for international exports.",
    img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Ajay Verma",
    comment:
      "Their team is professional and ensures every product is top quality. Very satisfied!",
    img: "https://images.unsplash.com/photo-1603415526960-f8f0f0a8b1f5?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Anjali Mehta",
    comment:
      "Amazing experience! The quality and authenticity of products are unmatched.",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
  },
];

const Clientslider = () => {
 const settings = {
  dots: false,
  infinite: true,
  speed: 800,
  slidesToShow: 3,   // default (lg & above)
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: true,

  responsive: [
    {
      breakpoint: 1024, // md to lg
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 768, // sm to md
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 480, // xs phones
      settings: {
        slidesToShow: 1,
      },
    },
    {
      breakpoint: 320, // xs phones
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};


  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
          Happy <span className="text-amber-600">Clients</span>
        </h2>

        <Slider {...settings}>
          {clients.map((client, index) => (
            <div key={index} className="px-4">
              <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center justify-between">
                <img
                  src={client.img}
                  alt={client.name}
                  className="w-24 h-24 rounded-full object-cover mb-4"
                />
                <p className="text-gray-600 text-sm md:text-base mb-4">
                  "{client.comment}"
                </p>
                <h3 className="text-lg font-semibold text-gray-800">
                  {client.name}
                </h3>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Clientslider;
