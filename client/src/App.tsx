import "./App.css";
import { Plus } from "lucide-react";
import Aside from "./layout/Aside";
import Modal from "./layout/Modal";
import { useState } from "react";
function App() {
  const [modal, setModal] = useState(false);

  return (
    <div className="flex">
      <Aside />
      <main className="bg-background flex-1 h-screen">
        <header className="flex flex-row justify-between items-center px-10 py-6">
          <h2 className="text-3xl text-text-primary font-semibold py-10">
            Projects
          </h2>
          <button
            onClick={(e) => {
              setModal(true);
              const button = e.currentTarget;

              button.classList.remove(
                "animate-squeeze",
                "animate-duration-100",
              );
              void button.offsetWidth;
              button.classList.add("animate-squeeze", "animate-duration-100");
            }}
            className=" flex items-center gap-2 border-2 px-6 h-18 rounded-2xl bg-accent cursor-pointer"
          >
            <Plus size={24} className="text-text-primary font-semibold" />
            <span className="text-xl text-text-primary">New Project</span>
          </button>
          {modal && <Modal setModal={setModal} />}
        </header>
      </main>
    </div>
  );
}

export default App;
