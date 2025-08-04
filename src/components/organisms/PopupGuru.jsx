import React from "react";
import DataGuru from "../../Data/Guru/DataGuru";
import ModalGuruDesign from "../molecules/ModalGuruDesign";

const PopupGuru = ({ isOpen, closeModal, selectedId }) => {
  const selectedGuru = DataGuru.find((guru) => guru.id === selectedId);

  return (
    <>
      {selectedGuru && (
        <ModalGuruDesign
          isOpen={isOpen}
          closeModal={closeModal}
          image={selectedGuru.image}
          nama={selectedGuru.nama}
          NIP={selectedGuru.NIP}
          tugas_tambahan={selectedGuru.tugas_tambahan}
          mengajar_mapel={selectedGuru.mengajar_mapel}
          mengajar_mapel2={selectedGuru.mengajar_mapel2}
          mengajar_mapel3={selectedGuru.mengajar_mapel3}
        />
      )}
    </>
  );
};

export default PopupGuru;
