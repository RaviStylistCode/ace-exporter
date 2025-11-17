import { useState, useEffect } from "react";

// Sample Product Data
const productsData = [
  {
    id: 1,
    name: "Premium Makhana",
    title: "Range of Makhana (Foxnut)",
    weight: "50g - 1kg",
    img: "https://images.unsplash.com/photo-1710421576768-ff985fa63b60?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFraGFuYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
  },
  {
    id: 2,
    name: "Classic Makhana",
    title: "Range of Makhana (Foxnut)",
    weight: "100g - 500g",
    img: "https://images.unsplash.com/photo-1710421576768-ff985fa63b60?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFraGFuYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
  },
  {
    id: 3,
    name: "Raw Almonds",
    title: "Dry Fruits",
    weight: "250g - 1kg",
    img: "https://images.unsplash.com/photo-1710421576768-ff985fa63b60?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFraGFuYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
  },
  {
    id: 4,
    name: "Premium Cashews",
    title: "Dry Fruits",
    weight: "250g - 1kg",
    img: "https://source.unsplash.com/400x300/?cashews,dryfruits",
  },
  {
    id: 5,
    name: "Kesar Pistachios",
    title: "Dry Fruits",
    weight: "100g - 500g",
    img: "https://source.unsplash.com/400x300/?pistachio,dryfruits",
  },
  {
    id: 6,
    name: "Black Pepper",
    title: "Spices",
    weight: "100g - 500g",
    img: "https://source.unsplash.com/400x300/?black-pepper,spices",
  },
  {
    id: 7,
    name: "Turmeric Powder",
    title: "Spices",
    weight: "250g - 1kg",
    img: "https://source.unsplash.com/400x300/?turmeric,spices",
  },
  {
    id: 8,
    name: "Fresh Apples",
    title: "Fresh Fruits & Vegetables",
    weight: "500g - 2kg",
    img: "https://source.unsplash.com/400x300/?apple,fruit",
  },
  {
    id: 9,
    name: "Organic Bananas",
    title: "Fresh Fruits & Vegetables",
    weight: "1kg",
    img: "https://source.unsplash.com/400x300/?banana,fruit",
  },
  {
    id: 10,
    name: "Fresh Tomatoes",
    title: "Fresh Fruits & Vegetables",
    weight: "500g - 2kg",
    img: "https://source.unsplash.com/400x300/?tomato,vegetable",
  },
];

// Duplicate data to make 25 items
while (productsData.length < 25) {
  const newItem = { ...productsData[productsData.length % 10], id: productsData.length + 1 };
  productsData.push(newItem);
}

export default function Products() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) return <p className="text-center text-lg font-semibold py-10">Loading products...</p>;

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {productsData.map((item) => (
        <div key={item.id} className="border rounded-2xl shadow p-4 bg-white">
          <img src={item.img} alt={item.name} className="w-full h-40 object-cover rounded-xl mb-3" />
          <h2 className="font-bold text-lg">{item.name}</h2>
          <p className="text-gray-600 text-sm">{item.title}</p>
          <p className="font-semibold text-sm mt-1">Weight: {item.weight}</p>
        </div>
      ))}
    </div>
  );
}
