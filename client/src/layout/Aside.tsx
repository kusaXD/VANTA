import React from "react";
import { House } from "lucide-react";
function Aside() {
  return (
    <aside className="bg-sidebar w-70 h-screen">
      <h2 className="animate-fade-in-up text-text-primary font-semibold text-3xl p-10">
        VANTA<span className="text-accent">.</span>
      </h2>

      <div className="ml-10">
        <div className="">
          <button className="animate-slide-in-left animate-delay-300 flex flex-row align-middle gap-3 text-text-primary text-2xl cursor-pointer">
            <House size={30} />
            <span>Home</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Aside;
