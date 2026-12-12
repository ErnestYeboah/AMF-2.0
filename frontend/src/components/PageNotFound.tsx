import { useNavigate } from "react-router-dom";

const PageNotFound = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-[60vh] content-center ">
      <div className=" w-[90%] mx-auto p-(--padding) text-center space-y-2 rounded-(--radius)">
        <h3 className="text-[4rem]">404 ERROR</h3>
        <p>PAGE NOT FOUND</p>
        <button onClick={() => navigate("/")}>Go to Home</button>
      </div>
    </section>
  );
};

export default PageNotFound;
