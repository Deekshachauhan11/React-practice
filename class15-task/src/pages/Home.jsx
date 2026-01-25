import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div id="productContext" className="flex items-center justify-center bg-black text-white h-screen flex-col gap-4">
      <h1 className="text-3xl font-bold">This is home page</h1>
      <button
        className="bg-white active:scale-95 text-black py-2 px-4 rounded"
        onClick={() => {
          navigate("/product");
        }}
      >
        Explore Products
      </button>
    </div>
  );
};

export default Home;
