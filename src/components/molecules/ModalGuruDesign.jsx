import React, { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";

const ModalGuruDesign = ({
  isOpen,
  closeModal,
  image,
  nama,
  NIP,
  tanggal_lahir,
  tugas_tambahan,
  mengajar_mapel,
  mengajar_mapel2,
  mengajar_mapel3,
  mengajar,
  mengajar2,
  mengajar3,
  mengajar4,
}) => {
  const [visible, setVisible] = useState(false);
  const [animationClass, setAnimationClass] = useState("scale-0 opacity-0");

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      setTimeout(() => {
        setAnimationClass("scale-100 opacity-100");
      }, 10); // Delay kecil agar transisi bisa dimulai
    } else {
      setAnimationClass("scale-0 opacity-0");
      setTimeout(() => {
        setVisible(false);
      }, 500); // Sesuai dengan durasi animasi
    }
  }, [isOpen]);

  return (
    visible && (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center z-50 transition-all duration-300 ease-in-out">
        <div
          className={`bg-white rounded-lg p-6 relative w-[90%] md:w-[800px] transform transition-all duration-500 ease-in-out ${animationClass}`}
        >
          <button
            onClick={closeModal}
            className="absolute top-3 right-4 text-2xl hover:text-red-700 text-black"
          >
            <AiOutlineClose />
          </button>
          <div className="flex gap-6 mt-5">
          <img
              src={image}
              alt="Profile"
              className="rounded-lg w-44 h-72 object-cover"
            />
         
            <div className="flex flex-col gap-2">
              
              <p>
                <strong>Nama :</strong> {nama}
              </p>
              <p>
                <strong>NIP :</strong> {NIP}
              </p>
              <p>
                <strong>Tanggal Lahir :</strong> {tanggal_lahir}
              </p>
              <p>
                <strong>Tugas Tambahan :</strong> {tugas_tambahan}
              </p>
              <div className="flex gap-3">
                <strong>Mengajar Mapel :</strong>
                <ul className="flex justify-center items-center gap-5">
                  <div className="flex flex-col">
                    <li>{mengajar_mapel}</li>
                    <li>{mengajar_mapel2}</li>
                    <li>{mengajar_mapel3}</li>
                  </div>
                </ul>
              </div>
              <div className="flex gap-3">
                <strong>Mengajar Di Kelas :</strong>
                <ul className="flex justify-center items-center gap-5">
                  <div className="flex flex-col">
                    <li>{mengajar}</li>
                    <li>{mengajar2}</li>
                    <li>{mengajar3}</li>
                    <li>{mengajar4}</li>
                  </div>
                </ul>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    )
  );
};

export default ModalGuruDesign;
