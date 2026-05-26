import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, product_data } from "../../features/ProductsApiSlice";
import ProductCard from "./ProductCard";
import { nanoid } from "@reduxjs/toolkit";
import "./products_page.css";
import Skeleton from "../utils/Skeleton";
import { useEffect } from "react";

const AllProducts = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const { products, fetch_product_status } = useSelector(product_data);

  return (
    <>
      {fetch_product_status === "pending" ? (
        <Skeleton key={nanoid()} />
      ) : (
        <div className="product_card_wrapper">
          {products &&
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            products.map((product, _) => (
              <ProductCard data={product} key={nanoid()} />
            ))}
        </div>
      )}
    </>
  );
};

export default AllProducts;
