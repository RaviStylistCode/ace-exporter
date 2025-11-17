import Homeabout from "../components/Homeabout";
import Productslider from "../components/Productslider";
import Clientslider from "../Extrapages/Clientslider";
import Coreteam from "../Extrapages/Coreteam";
import Ourachievement from "../Extrapages/Ourachievement";
import Qualityproduct from "../Extrapages/Qualityproduct";
import { Globe, ShieldCheck, Users } from "lucide-react";

const reasons = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-blue-600" />,
    title: "Best Quality & Price",
    description:
      "We make sure that in spite of highs and lows of the market we give the best quality products at the best price.",
  },
  {
    icon: <Globe className="w-10 h-10 text-blue-600" />,
    title: "Global Presence",
    description:
      "Even if you are planning to export across multiple continents, we’ve got you covered. Our global presence will allow your products to be exported to various countries.",
  },
  {
    icon: <Users className="w-10 h-10 text-blue-600" />,
    title: "Team Of Experts",
    description:
      "We have the best experts to refine and check the quality of the products before exporting. Their quality and authenticity is intricately scrutinized by our special team.",
  },
];

const Home = () => (
  <div className="p-4">
    
     {/* slider */}
      <div className='w-full  '>
        <Productslider/>
      </div>

    {/* Home about section */}
      <div>
        <Homeabout/>
      </div>

      {/* Our quality products */}
      <div>
        <Qualityproduct/>
      </div>

      {/* why choose us */}
      <div>
       <section className="bg-white py-7 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
          Why Choose Us?
        </h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="group bg-gray-200 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-8 text-center hover:-translate-y-2"
            >
              <div className="flex justify-center mb-5">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
      </div>

      {/* video about us */}
      <div className="w-full ">
      <section className="bg-gray-50 w-full rounded-2xl">
     <iframe
            className=" top-0 left-0 w-full h-96"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your video URL
            title="Nehashi International Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
    </section>
      </div>

      {/* our Achievement */}
      <div>
        <Ourachievement/>
      </div>

      {/* happy client */}
      <div>
        <Clientslider/>
      </div>


      {/* core team */}
      <div>
        <Coreteam/>
      </div>

  </div>
);
export default Home;
