import React from "react";
import { useModal } from "../molecules/ModalLogic";
import PopupGuru from "./PopupGuru";

const ModalPopup = () => {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <div className="relative">
      <button
        onClick={openModal}
        className="bg-blue-500 text-white px-4 py-2 rounded-md"
      >
        Details
      </button>
      <PopupGuru isOpen={isOpen} closeModal={closeModal} />
    </div>
  );
};

export default ModalPopup;
