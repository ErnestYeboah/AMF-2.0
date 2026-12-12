import { useSelector } from "react-redux";
import { product_data } from "../../features/ProductsApiSlice";
import ProductCard from "./ProductCard";
import { useEffect, useState } from "react";

const YouMayAlsoLikeDiv = () => {
  const { products } = useSelector(product_data);
  const [random, setRandom] = useState(0);
  function callRandom() {
    setRandom(Math.floor(Math.random() * productsToShowForYou.length));
  }
  useEffect(() => {
    callRandom();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const firstFiveProducts = products.slice(0, 6);
  const anotherFiveProducts = products.slice(6, 12);
  const anotherFive = products.slice(12, 19);

  const productsToShowForYou = [
    firstFiveProducts,
    anotherFiveProducts,
    anotherFive,
  ];

  return (
    <div className="similar_products_wrapper">
      <h2 className="mb-[1rem]">You may also like</h2>
      <div className="similar_products_div ">
        {productsToShowForYou[random].map((item, index) => (
          <ProductCard data={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default YouMayAlsoLikeDiv;
