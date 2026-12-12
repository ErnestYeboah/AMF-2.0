import { useSelector } from "react-redux";
import { cartApiData } from "../../features/CartSlice";
import CheckOutModal from "./CheckOutModal";
import { IoCheckmarkCircle } from "react-icons/io5";
import CartItemCard from "./CartItemCard";
import { useCookies } from "react-cookie";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AddressCard from "./AddressCard";

const ConfirmOrder = () => {
  const { userAddressData, cart } = useSelector(cartApiData);
  const [cookie] = useCookies(["token"]);
  const navigate = useNavigate();
  useEffect(() => {
    if (!cookie["token"]) {
      navigate("/cart");
    }
  }, [cookie, navigate]);

  return (
    <>
      <div className="confirm_order_page">
        <div className="first_col">
          <div className="customer__address">
            <h2 className="flex gap-1 mb-[1rem] ">
              <IoCheckmarkCircle
                className={userAddressData ? "text-green-500" : "text-red-500"}
              />
              CUSTOMER ADDRESS
            </h2>
            <h3 className="mb-[.2rem]">ADDRESS BOOK</h3>
            <AddressCard />
          </div>
          <div className="cart_items">
            {cart &&
              cart.map((item, index) => (
                <CartItemCard key={index} data={item} />
              ))}
          </div>
        </div>
      </div>
      <CheckOutModal />
    </>
  );
};

export default ConfirmOrder;
