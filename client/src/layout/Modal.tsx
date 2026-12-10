import React from "react";
import type { ModalProps } from "../types/modal";
import { Plus } from "lucide-react";
function Modal({ setModal }: ModalProps) {
  return (
    <div className="animate-fade-in animate-duration-200 flex justify-center items-center fixed top-0 left-0 right-0 bottom-0">
      <div className=" bg-surface w-250 h-120 flex flex-col px-10 py-5">
        <h2 className="text-text-primary font-semibold text-3xl">
          Create Project
        </h2>
        <div className="mt-5 gap-4 flex flex-col">
          <div className="flex flex-col gap-2">
            <p className="text-text-primary text-2xl">Project name</p>
            <input
              type="text"
              className="border-2 border-border rounded-sm h-13 focus:outline focus:outline-text-primary text-text-primary text-2xl font-bold px-3"
            />
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-text-primary text-2xl">Description</p>
            <textarea className="border-2 border-border rounded-sm h-30 focus:outline focus:outline-text-primary text-text-primary text-1xl font-bold px-3 py-2" />
          </div>
        </div>
        <div className="mt-auto flex justify-end gap-4">
          <button
            onClick={() => setModal(false)}
            className="w-35 h-15 bg-border text-2xl text-text-primary rounded-sm cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => setModal(false)}
            className="w-40 h-15 bg-accent text-2xl text-black rounded-sm flex flex-row items-center justify-center gap-1 cursor-pointer"
          >
            <Plus size={30}></Plus>
            <span>Create</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
