import React, { useEffect, useState } from "react";
// import { productsData } from "../assets/data.jsx";
import Productcard from "../components/ProductCard.jsx";
import axios from "axios";
import { Loader2 } from "lucide-react";

function Shop() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setIsLoading(true);
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setData(res.data))
      .finally(() => setIsLoading(false));
  }, []);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      {isLoading ? (
        <div className="sm:col-span-2 lg:col-span-4 p-10">
          <Loader2 className="animate-spin m-auto text-blue-600" size={50} />
        </div>
      ) : (
        data.map((product, index) => (
          <Productcard
            key={index}
            name={product.title}
            description={product.description}
            price={product.price}
            image={product.image}
          />
        ))
      )}
    </div>
  );
}

export default Shop;
