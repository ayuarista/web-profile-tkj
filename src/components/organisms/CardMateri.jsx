import React, {useEffect} from 'react'
import CardPelajaran from '../molecules/CardPelajaran'
import AOS from "aos";
import "aos/dist/aos.css";

const dataMateri = [
    {
        no: "01",
        title: "Teknologi Layanan Jaringan",
        desc: "Teknologi layanan jaringan adalah teknologi yang dirancang dan dibangun untuk melayani pengguna yang menggunakan berbagai macam perangkat yang berbeda.",
    },
    {
        no: "02",
        title: "Administrasi Sistem Jaringan",
        desc: "Administrasi Jaringan Komputer adalah sebuah pekerjaan dari para administrator jaringan yang bertugas untuk mengatur sebuah jaringan komputer baik dalam skala kecil maupun skala besar.",
    },
    {
        no: "03",
        title: "Teknologi Jaringan Berbasis Luas (WAN)",
        desc: "Jaringan area luas (WAN) adalah teknologi yang menghubungkan kantor, pusat data, aplikasi cloud, dan penyimpanan cloud  secara bersamaan.",
    }
]
const CardMateri = () => {
    useEffect(() => {
        AOS.init({
            duration: 1500,
        });
    }, []);

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12' data-aos="fade-up">
        {dataMateri.map((item, index) => (
            <CardPelajaran
            key={index}
            no={item.no}
            title={item.title}
            desc={item.desc}
            />
        ))}
    </div>
  )
}

export default CardMateri