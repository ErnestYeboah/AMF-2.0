import Featured from "./featured/Featured";
import "./home.css";
import TrendingProducts from "./trending_products/TrendingProducts";
import VideoBackground from "./VideoBackground";

const Homepage = () => {
  return (
    <div>
      <VideoBackground />
      <Featured />
      <TrendingProducts />
    </div>
  );
};

export default Homepage;
