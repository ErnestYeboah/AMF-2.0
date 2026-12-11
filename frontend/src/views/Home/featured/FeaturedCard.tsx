import { useNavigate } from "react-router-dom";
import type { Featured } from "./featured_data";

const FeaturedCard = ({ data }: { data: Featured }) => {
  const { cta_text, id, image_url, to } = data;
  const navigate = useNavigate();

  return (
    <div className={`card card-${id}`}>
      <figure>
        <img
          src={`/assests/${image_url}`}
          width={"100px"}
          height={"100px"}
          alt="anna-hecker-jewelry"
          loading="lazy"
        />
      </figure>
      <div className="featured_cta">
        <p>{cta_text}</p>
        <button onClick={() => navigate(`${to}`)}>Shop</button>
      </div>
    </div>
  );
};

export default FeaturedCard;
