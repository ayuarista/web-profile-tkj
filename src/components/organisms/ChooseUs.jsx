import React from "react";
import { MdCable } from "react-icons/md";
import { LuCable } from "react-icons/lu";
import { FaLaptopHouse } from "react-icons/fa";
import FeatureSection from "../molecules/FeatureSection";
import { MdOutlineSystemSecurityUpdateWarning } from "react-icons/md";
import { MdOutlineBiotech } from "react-icons/md";
const Data = [
  {
    icons: <MdOutlineBiotech />,
    title: "Technical Support System",
    desc: "Seseorang yang ahli di bidang teknisi dan terdapat di sebuah organisasi atau perusahaan",
  },
  {
    icons: <LuCable />,
    title: "Internet Service Provider",
    desc: " Perusahaan atau organisasi yang menyediakan layanan akses internet kepada pelanggan",
  },
  {
    icons: <FaLaptopHouse />,
    title: "Network Engineer",
    desc: "Profesi yang berperan penting dalam menjaga stabilitas dan keamanan konektivitas jaringan",
  },
  {
    icons: <MdOutlineSystemSecurityUpdateWarning/>,
    title: "Cyber Security Specialist",
    desc: "Profesi yang melindungi sistem komputer dari serangan malware, hacking, dan pencurian data",
  },
];
const ChooseUs = () => {
  return (
    <div className="flex flex-col gap-5">
      {Data.map((item, index) => (
        <FeatureSection
          key={index}
          icons={item.icons}
          title={item.title}
          desc={item.desc}
        />
      ))}
    </div>
  );
};

export default ChooseUs;
