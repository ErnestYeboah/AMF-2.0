import { Link } from "react-router-dom";
import { categoriesList } from "../../components/Navbar/categories_data";

const Footer = () => {
  return (
    <footer>
      <h2 className="company_name">Amaeton Fashion House</h2>

      <div className="list_links">
        <h2>Quick Links</h2>
        <div className="space-y-2">
          {categoriesList.map((list, index) => (
            <Link key={index} to={list.to}>
              {list.category}
            </Link>
          ))}
        </div>
      </div>
      <div className="cta">
        <h2>Call Us To Order</h2>
        <Link to={"tel: 0203631431"}>0203631431 &nbsp;</Link> / &nbsp;
        <Link to={"tel: 0591431484"}>0591431484</Link>
      </div>

      <p className="brand_name">
        &copy;Amaeton Fashion House @{new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
