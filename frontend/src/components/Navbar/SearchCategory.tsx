import { useState } from "react";
import { Link } from "react-router-dom";
import { categoriesList } from "./categories_data";

const SearchCategory = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  return (
    <div className="category_wrapper">
      {categoriesList.map((list, index) => (
        <Link
          onClick={() => setSelectedCategory(list.category)}
          to={list.to}
          className={
            list.category == selectedCategory
              ? "active capitalize"
              : "capitalize"
          }
          key={index}
        >
          {list.category}
        </Link>
      ))}
    </div>
  );
};

export default SearchCategory;
