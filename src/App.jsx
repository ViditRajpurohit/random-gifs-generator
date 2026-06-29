import Random from "./components/Random";
import Tag from "./components/Tag";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center relative py-24">
      {/* Header */}
      <h1 className="w-11/12 max-w-4xl bg-white text-slate-800 rounded-xl text-center font-bold text-3xl md:text-4xl p-4 shadow-lg tracking-wide uppercase">
        Random GIFs Generator
      </h1>

      {/* Component Container */}
      <div className="flex flex-col gap-8 w-full items-center mt-10">
        <Random />
        <Tag />
      </div>
    </div>
  );
}
