import React from "react";
import type { ModalProps } from "../types/modal";
function Modal({ setModal }: ModalProps) {
  return (
    <div className="flex justify-center items-center fixed top-0 left-0 right-0 bottom-0">
      <div className=" bg-surface w-450 h-250 flex flex-col">
        <h2></h2>
        <div className="mt-auto flex justify-end">
          <button onClick={() => setModal(false)}>close</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
