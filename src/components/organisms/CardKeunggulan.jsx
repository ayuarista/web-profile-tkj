import React, {useEffect} from "react";
import CardHero from "../molecules/CardHero";
import AOS from "aos";
import "aos/dist/aos.css";

const DataTKJ = [
    {
        title: "Pemahaman Jaringan Komputer",
        desc: "Mempelajari instalasi, konfigurasi, dan pemeliharaan jaringan komputer.",
        image: "https://plus.unsplash.com/premium_photo-1683134018612-560033455e43?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      {
        title: "Memiliki Sertifikasi Professional",
        desc: "TKJ memberikan lebih banyak praktik langsung dibandingkan teori.",
        image: "https://plus.unsplash.com/premium_photo-1661644855595-7b82bbee2e27?q=80&w=1814&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      {
        title: "Mempunyai Wawasan Keamanan Jaringan",
        desc: "Memahami konsep dan teknik keamanan jaringan untuk melindungi data/",
        image: "https://plus.unsplash.com/premium_photo-1661765169155-a1861f0efb57?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
];
const CardKeunggulan = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500, // Pastikan durasi cukup lama agar terlihat
    });
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12" data-aos="fade-up">
      {DataTKJ.map((item, index) => (
        <CardHero
          key={index}
          title={item.title}
          desc={item.desc}
          image={item.image}
        />
      ))}
    </div>
  );
};

export default CardKeunggulan;
