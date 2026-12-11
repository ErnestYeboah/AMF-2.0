import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar/Navbar";
import Homepage from "./views/Home/Homepage";
import Footer from "./views/Home/Footer";
import PageNotFound from "./components/PageNotFound";

function App() {
  return (
    <>
      <ToastContainer />
      {location.pathname !== "/checkout_address" && <Navbar />}
      <Routes>
        <Route path="/" element={<Homepage />} />
        {/* <Route path="/products" element={<AllProducts />} />
        <Route path={`/:token/identification`} element={<SendOtpRequest />} />
        <Route path="/:token/verify_otp" element={<VerifyOtpRequest />} />
        <Route path="/:token/set_password" element={<PasswordSet />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/favorite" element={<FavoriteHome />} />
        <Route
          path="/products/category/:category"
          element={<CategoryProductPage />}
        />
        <Route
          path="/product/:product_name"
          element={<DetailedProductCard />}
        />
        <Route path="/cart" element={<CartHome />} />
        <Route
          path="/products/search/:name"
          element={<FoundSearchedItemPage />}
        />
        <Route path="/checkout_address" element={<CheckoutAddress />} />
        <Route path="/confirm_order" element={<ConfirmOrder />} />
        <Route path="/my_account" element={<MyAccount />} />
        <Route path="/address" element={<AddressBook />} />
        <Route path="/history" element={<History />} />
        <Route path="/account_settings/:token" element={<AccountSettings />} />
        <Route
          path="/reset_password_verification/:token"
          element={<VerifyPasswordChangeOtp />}
        />
        <Route path="/reset_password/:token" element={<PasswordReset />} /> */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      {location.pathname !== "/confirm_order" && <Footer />}
    </>
  );
}

export default App;
