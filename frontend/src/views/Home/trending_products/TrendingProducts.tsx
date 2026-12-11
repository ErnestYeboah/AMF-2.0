import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { trendingProductData } from "./trending_product_data";

const TrendingProducts = () => {
  const navigate = useNavigate();

  return (
    <div className="trending_products_wrapper">
      <div className="text">
        <h2>MORE CHOICE</h2>
        <h2>MORE RUNNING</h2>
        <button
          className="mt-[.5rem]"
          onClick={() => navigate("/products/category/shoes")}
        >
          Shop Now
        </button>
      </div>

      <div className="trending_products">
        {trendingProductData.map((product, index) => (
          <Fragment key={product.product_name}>
            {index === 6 && <div className="card card_seven" />}
            <div className={`card ${product.card_class} `}>
              <p>{product.product_name}</p>
              <button onClick={() => navigate(product.to)}>Shop</button>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default TrendingProducts;
