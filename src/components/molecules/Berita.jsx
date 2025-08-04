import React, {useEffect} from "react";
import { FaCalendarAlt } from "react-icons/fa";
import SmkFest from "../../assets/smkFest.jpg"
import Training from "../../assets/training.jpg"
import KunjunganLombok from "../../assets/kunjunganLombok.jpg"
import LombaJsc from "../../assets/lombaJsc.jpg"
import { FaClock } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
const Berita = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
    });
  }, []);
    const newsData = [
      {
        id: 1,
        image: SmkFest,
        title: "Prestasi Gemilang Teman-Teman di SMKFest2024 Region Denpasar",
        date: "31 Jan, 2024",
        time: "09:00 AM - 12:00 AM",
        link: "https://www.instagram.com/p/C2wN0NNPsNV/?igsh=MWpyZGpoa3g3endrag==https://www.instagram.com/smknegeri1denpasar", // Replace with actual link
      },
      {
        id: 2,
        image: Training,
        title: "Kegiatan training dan sertifikasi MTCNA di MikroTik Academy SMKN 1 Denpasar ",
        date: "05 Apr, 2024",
        time: "1:00 PM - 3:00 PM",
        link: "https://www.instagram.com/p/C5YhkV2vITH/?igsh=c2VpM3JrcnlrcHZl",
      },
      {
        id: 3,
        image: KunjunganLombok,
        title: "Kunjungan dari SMKN 1 Batuliang, Lombok Tengah",
        date: "04 Dec, 2023",
        time: "2:00 PM - 4:00 PM",
        link: "https://www.instagram.com/p/C0bQCN-vf0a/?igsh=djBwa213djh0OTk5", 
      },
    ];
  
    const mainNews = {
      image: LombaJsc,
      title: "Penyerahan Piagam Penghargaan dan Hadiah Lomba Junior Sentinel Challenge (JSC) 2024 ",
      date: "06 Sep, 2024",
      time: "8:00 AM - 11:00 AM",
      description:
        "Penyerahan Piagam Penghargaan dan Hadiah Lomba Junior Sentinel Challenge (JSC) 2024 oleh Diskominfos Provinsi Bali. Pada ajang ini siswa an. I Wayan Agus Darma Putra/XII TKJ1 meraih Juara III dan I Putu Eka Sukra Wirawan/ XII TKJ2 meraih Juara I.",
      link: "https://www.instagram.com/p/C_j_rklPviL/?igsh=MTJpc204ZHZ2cGd3ag==", // Replace with actual link
    };
  
    return (
      
      <div className=" flex mx-auto px-4 py-8 gap-5" data-aos="fade-up">  
        {/* Main News */}
        <div className="mb-8 bg-white">
          <img src={mainNews.image} alt={mainNews.title} className="w-full h-64 object-cover rounded-lg mb-4" />
          <div className="flex items-center text-gray-500 mb-2 text-sm">
            <FaCalendarAlt className="mr-2" />
            <span>{mainNews.date}</span>
          </div>
          <h2 className="text-xl font-semibold mb-2">
            <a href={mainNews.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {mainNews.title}
            </a>
          </h2>
          <p className="text-gray-500 text-sm">{mainNews.description}</p>
        </div>
  
        {/* Other News */}
        <div className="flex flex-col flex-wrap">
          {newsData.map((news) => (
            <div key={news.id} className="bg-white overflow-hidden flex flex-row">
              <img src={news.image} alt={news.title} className="w-full h-32 object-cover rounded-lg" />
              <div className="p-4">
                <div className="flex items-center text-gray-500 mb-2 text-xs">
                  <FaCalendarAlt className="mr-2" />
                  <span>{news.date}</span>
                </div>
                <h3 className="text-sm font-semibold mb-2 text-black">
                  <a href={news.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {news.title}
                  </a>
                </h3>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    );
  };
  
  export default Berita;