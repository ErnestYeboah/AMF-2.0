import { featuredCardData } from "./featured_data";
import FeaturedCard from "./FeaturedCard";

const Featured = () => {
  return (
    <div className="featured_wrapper">
      <h2 className="mb-[.5rem]">FEATURED</h2>
      <div className="featured_grid">
        {featuredCardData.map((card, index) => (
          <FeaturedCard data={card} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Featured;
