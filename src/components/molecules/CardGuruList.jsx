import React, { useState } from "react";
import DataGuru from "../../Data/Guru/DataGuru"; 
import DataCardGuru from "../../Data/Guru/DataCardGuru"; 
import CardGuru from "./CardGuru";
import ModalGuruDesign from "../molecules/ModalGuruDesign";

const CardGuruList = () => {
  const [selectedGuru, setSelectedGuru] = useState(null);

  // Open modal and set selectedGuru based on the ID
  const openModal = (id) => {
    const guru = DataGuru.find((item) => item.id === id);
    setSelectedGuru(guru);
  };

  // Close modal by setting selectedGuru to null
  const closeModal = () => {
    setSelectedGuru(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {DataCardGuru.map((item) => (
        <CardGuru
          key={item.id}
          data={item}
          onClick={() => openModal(item.id)}
        />
      ))}

      {/* Conditionally render the modal if selectedGuru is not null */}
      {selectedGuru && (
        <ModalGuruDesign
          isOpen={!!selectedGuru}
          closeModal={closeModal}
          {...selectedGuru}
        />
      )}
    </div>
  );
};

export default CardGuruList;
