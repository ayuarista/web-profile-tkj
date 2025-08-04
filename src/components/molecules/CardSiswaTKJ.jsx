import React, {useEffect} from "react";
import AOS from "aos";
import "aos/dist/aos.css";
const CardSiswaTKJ = ({ student }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);
  return (
    <div className="">
      <div className=" bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex justify-center">
          <img
            className="w-24 h-24 object-cover rounded-full border-4 border-primary"
            src={student.image}
            alt=""
          />
        </div>

        <div className="text-center mt-2">
          <h2 className="text-[17px] font-semibold">{student.nama}</h2>
          <p className="text-gray-400 font-medium text-[14px] mt-2">Nis : {student.nis}</p>
        </div>

        <div className="grid grid-cols-3 text-center mt-4 mb-4">
          <div>
            <p className="text-base font-medium text-primary">
              {student.gender}
            </p>
            <p className="text-gray-300 text-xs">Gender</p>
          </div>
          <div>
            <p className="text-base font-medium text-primary">
              {student.kelas}
            </p>
            <p className="text-gray-300 text-xs">Kelas</p>
          </div>
          <div>
            <p className="text-base font-medium text-primary">
              {student.absen}
            </p>
            <p className="text-gray-300 text-xs">Absen</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSiswaTKJ;
