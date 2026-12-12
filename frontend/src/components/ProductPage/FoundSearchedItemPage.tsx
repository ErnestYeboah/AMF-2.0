import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  getSearchValue,
  product_data,
  searchByName,
} from "../../features/ProductsApiSlice";
import ProductCard from "./ProductCard";
import { nanoid } from "@reduxjs/toolkit";
import "../ProductPage/products_page.css";
import YouMayAlsoLikeDiv from "./YouMayAlsoLikeDiv";
import NoSearchResults from "./NoSearchResults";
import Skeleton from "../utils/Skeleton";

const FoundSearchedItemPage = () => {
  const { name: searchedName } = useParams();
  const dispatch = useDispatch();
  const { searchedProducts, search_by_name_status } = useSelector(product_data);

  // get the user selected item from suggestions list to display in the search placeholder
  useEffect(() => {
    dispatch(getSearchValue(searchedName));
    dispatch(searchByName(searchedName));
  }, [dispatch, searchedName]);

  return (
    <>
      {search_by_name_status === "pending" && <Skeleton />}
      {searchedProducts.length === 0 ? (
        <NoSearchResults />
      ) : (
        <div className="product_card_wrapper searched_products_wrapper">
          {searchedProducts &&
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            searchedProducts.map((item, _) => (
              <ProductCard key={nanoid()} data={item} />
            ))}
        </div>
      )}
      <YouMayAlsoLikeDiv />
    </>
  );
};

export default FoundSearchedItemPage;
