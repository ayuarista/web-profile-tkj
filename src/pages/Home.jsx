import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaRecycle } from "react-icons/fa6";
import { IoLeafOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { GrTechnology } from "react-icons/gr";
import skensa from "../assets/skensa2.jpg";
import bg from "../assets/bg.jpg";
import CardKeunggulan from "../components/organisms/CardKeunggulan";
import CardMateri from "../components/organisms/CardMateri";
import HeroChooseUs from "../components/molecules/HeroChooseUs";
import Berita from "../components/molecules/Berita";
import Gallery from "../components/molecules/Gallery";
import CardCTA from "../components/molecules/CardCTA";
const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500, 
    });
  }, []);
  return (
    <div className="pt-16">
      <div
        className="w-full md:min-h-[50vh] min-h-[55vh] lg:min-h-[89vh] xl:min-h-[59vh] bg-cover bg-center text-black bg-blend-multiply bg-black/65 flex justify-center items-center"
        style={{
          backgroundImage: `url(${skensa})`,
        }}
      >
        <div className="text-white text-center p-12 max-w-[90%] md:max-w-[80%] lg:max-w-[70%]">
          <div>
            <p
              class="font-medium text-lg tracking-widest text-white bg-primary w-full mb-2 rounded-lg"
              data-aos="fade-down"
            >
              SMK NEGERI 1 DENPASAR
            </p>
            <h1
              className="text-4xl md:text-7xl lg:text-7xl font-bold mt-0"
              data-aos="zoom-in"
            >
              TEKNIK KOMPUTER DAN JARINGAN
            </h1>
            <p className="text-gray-200 mt-2 text-[14px]" data-aos="fade-up">
              SMK Negeri 1 Denpasar berfokus pada pendidikan kejuruan berbasis
              teknologi untuk menghasilkan lulusan yang menguasai teori dan
              keterampilan praktis sesuai kebutuhan industri. Kami menawarkan
              program keahlian di bidang Teknik dengan pelatihan yang relevan
              dengan perkembangan dunia kerja.
            </p>
          </div>
          <div
            className="flex items-center justify-center gap-5 mt-5"
            data-aos="fade-up"
          >
            <a href="#hero">
              <button className="px-6 py-2 rounded text-sm bg-primary text-white">
                Get Started!
              </button>
            </a>
            <Link to="/sign-up">
              <button className="px-6 py-2 rounded text-sm border border-primary  hover:bg-primary text-white transition-all ease-in-out duration-200">
                Create Account
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div
        className="w-full md:min-h-[87vh] min-h-[15vh] lg:min-h-[79vh] xl:min-h-[89vh] bg-cover bg-center text-white"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      >
        <section id="hero">
          <div className="text-center mt-8">
            <h1
              className="text-primary font-bold text-4xl"
              data-aos="fade-down"
            >
              "Abhyasad Dharyate Vidya"
            </h1>
            <h1 className="mt-3 text-black" data-aos="fade-up">
              Pelihara Ilmu Pengetahuan dengan cara mengamalkan dalam praktik
              kehidupan
            </h1>
          </div>
          <div className="mx-8 lg:mx-12 mt-7 sm:mt-16">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center justify-center">
              <div
                className="bg-cover object-cover w-64 sm:w-72 md:w-96 border-dotted border-primary dark:text-hero border-[6px] p-3 rounded-lg"
                data-aos="fade-right"
              >
                <img
                  src={
                    "https://plus.unsplash.com/premium_photo-1661715955019-89f39802cd4d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  }
                  alt="mission"
                  className="w-full"
                />
              </div>
              <GrTechnology className="text-birumuda animate-slow-rotate text-6xl sm:text-5xl lg:text-6xl md:text-6xl" />
              <div
                className="text-white text-center lg:text-left"
                data-aos="fade-left"
              >
                <h1 className="font-bold text-2xl sm:text-3xl lg:text-[32px] font-Poppins text-primary dark:text-hero">
                  Apa Itu Jurusan TKJ?
                </h1>
                <p className="font-Poppins text-sm lg:text-base md:text-lg mt-3 max-w-md text-justify leading-relaxed text-black">
                  TKJ Adalah singkatan dari{" "}
                  <span className="text-[17px] md:text-xl lg:text-[18px] text-primary dark:text-hero font-bold">
                    Teknik Komputer Jaringan.{" "}
                  </span>
                  TKJ merupakan sebuah kejuruan yang mempelajari tentang cara
                  merakit komputer, mengenal dan mempelajari komponen hardware
                  apa saja yang ada di dalam komputer, merakit komputer serta
                  fokus mempelajari jaringan dasar. Tidak hanya itu selama tiga
                  tahun belajar di TKJ anda akan belajar sistem kerja jaringan.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Kelebihan jurusan TKJ */}
        <div className="mt-14 lg:mx-12 mx-8">
          <p
            className="text-uppercase text-secondary text-[15px] tracking-widest mb-2 font-Poppins"
            data-aos="fade-down"
          >
            KEUNGGULAN
          </p>
          <h1
            className="text-primary text-3xl lg:text-[32px] font-bold"
            data-aos="fade-right"
          >
            Kelebihan Jurusan TKJ
          </h1>
          <CardKeunggulan />
        </div>
        {/*  Apa saja yang dipelajari di Jurusan TKJ? */}
        <div className="mt-14 lg:mx-12 mx-8">
          <p className="text-secondary text-[15px] tracking-widest"data-aos="fade-right">MATERI</p>
          <h1 className="text-primary text-3xl lg:text-[32px]  font-bold" data-aos="fade-up">
            Apa saja yang dipelajari di Jurusan TKJ?
          </h1>
          <CardMateri />
        </div>
      </div>

      {/* Prospek Kerja TKJ */}
      <div className="mt-14" data-aos="zoom-in">
        <HeroChooseUs />
      </div>
      {/* Gallery */}
       <div className="mt-14 mx-12 mb-7">
        <p className="text-base xl:text-lg font-medium tracking-widest text-secondary mb-4 uppercase md:text-lg" data-aos="fade-down">
          Gallery
        </p>
        <h2 className=" text-primary text-left lg:text-4xl xl:text-5xl text-3xl font-semibold mb-10 md:text-5xl" data-aos="fade-up">
        Kegiatan Jurusan TKJ
        </h2>
        <div className="flex  gap-5 sm:flex-col" data-aos="fade-up">
          <div className="flex flex-col gap-5">
            <div className="flex gap-5">
              <Gallery
                image="https://img.freepik.com/free-photo/cables-red-light-background_23-2148882660.jpg?t=st=1731560460~exp=1731564060~hmac=238b2568a9480b77c7002f29f91199512739b66fc7772a91c8da410b5e1f9f17&w=826"
                title="Membuat Koneksi Jaringan"
                link="#"
                style="min-w-72 xl:min-w-96 flex-1"
              />
              <Gallery
                image="https://img.freepik.com/free-photo/networking-concept-still-life-composition_23-2149035685.jpg?t=st=1731560546~exp=1731564146~hmac=30f96def384f37154b3a0c00a928e19fc4d7fc1308884ba1d65b19c28314d1f5&w=826"
                title="Memperbaiki Kabel"
                link="#"
                style="min-w-72 flex-1"
              />
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <Gallery
              image="https://img.freepik.com/free-photo/electrical-panel-with-fuses-contactors-closeup_169016-52848.jpg?t=st=1731560656~exp=1731564256~hmac=01af0dab19cd9f895cef8fe79e95f96a05969b9694cc98cb1de76fe0f5eb27bb&w=826"
              title="Memasang CCTV"
              link="#"
              style="min-w-72 flex-1"
            />
          </div>
        </div>
      </div>
      <CardCTA/>
      {/* Berita */}
      <div className="mt-14 lg:mx-12 mx-8">
        <p
          className="text-uppercase text-secondary text-[15px] tracking-widest mb-2 font-Poppins"
          data-aos="fade-right"
        >
          BERITA
        </p>
        <h1
          className="text-primary text-3xl lg:text-[32px] font-bold"
          data-aos="fade-up"
        >
          Berita Jurusan TKJ
        </h1>
        <Berita />
      </div>
    </div>
  );
};

export default Home;
