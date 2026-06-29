import { useEffect, useState } from "react";
import axios from "axios";

const API_KEY =
  import.meta.env.VITE_GIPHY_API_KEY || process.env.REACT_APP_GIPHY_API_KEY;

function Spinner() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
      <p className="text-emerald-100 font-medium tracking-wide animate-pulse">
        Loading new GIF...
      </p>
    </div>
  );
}

export default function Tag() {
  const [currGIF, setGIF] = useState("");
  const [loading, setLoading] = useState(false);
  const [currInp, setInp] = useState("Taarak Mehta");

  async function fetchData() {
    setLoading(true);
    try {
      const URL = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${currInp}`;
      const output = await axios.get(URL);
      const imgUrl = output.data.data.images.fixed_height.url;
      setGIF(imgUrl);
    } catch (error) {
      console.error("Error fetching the GIF", error);
    } finally {
      setLoading(false);
    }
  }

  function generateHandler() {
    fetchData();
  }

  function changeHandler(event) {
    setInp(event.target.value);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="w-11/12 max-w-xl bg-blue-600 border border-blue-500 rounded-2xl flex flex-col items-center p-6 gap-y-5 shadow-2xl">
      <h2 className="text-white text-xl md:text-2xl font-bold uppercase tracking-wider underline decoration-2 underline-offset-4 text-center break-all px-2">
        Random {currInp} Gif
      </h2>

      <div className="w-full h-64 flex items-center justify-center bg-blue-700/50 rounded-lg overflow-hidden border border-blue-400/30">
        {loading ? (
          <Spinner />
        ) : (
          currGIF && (
            <img
              src={currGIF}
              alt="Random Tag GIF"
              className="w-full h-full object-contain"
            />
          )
        )}
      </div>

      <input
        type="text"
        value={currInp}
        onChange={changeHandler}
        className="w-10/12 text-lg py-2 px-4 rounded-xl border border-gray-300 text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={generateHandler}
        disabled={loading}
        className={`w-10/12 text-blue-900 font-semibold text-lg py-2.5 px-5 rounded-xl shadow-md transition-all duration-200 active:scale-95
          ${loading ? "bg-blue-300 cursor-not-allowed opacity-70" : "bg-white/90 hover:bg-white hover:shadow-xl"}`}
      >
        {loading ? "Searching..." : "Generate New GIF"}
      </button>
    </div>
  );
}
