import React, { useState } from "react";
import SearchBar from "../../molecules/SearchBar";
import SortByFilter from "../../molecules/SortByFilter";
import CardSiswaTKJ from "../../molecules/CardSiswaTKJ";
import DataSiswaXTKJ1 from "../../../Data/X TKJ/DataSiswaXTKJ1";

const CollectData10TKJ1 = () => {
  const [sortedData, setSortedData] = useState(DataSiswaXTKJ1);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSort = (option) => {
    let sortedArray = [...DataSiswaXTKJ1];
    switch (option) {
      case "Absen terbesar ke terkecil":
        sortedArray.sort((a, b) => (b.absen || 0) - (a.absen || 0));
        break;
      case "Absen terkecil ke terbesar":
        sortedArray.sort((a, b) => (a.absen || 0) - (b.absen || 0));
        break;
      case "Laki - Laki":
        sortedArray = sortedArray.filter(
          (student) => student?.gender === "Laki-Laki"
        );
        break;
      case "Perempuan":
        sortedArray = sortedArray.filter(
          (student) => student?.gender === "Perempuan"
        );
        break;
      case "Nama (A - Z)":
        sortedArray.sort((a, b) => (a.nama || "").localeCompare(b.nama || ""));
        break;
      case "Nama (Z - A)":
        sortedArray.sort((a, b) => (b.nama || "").localeCompare(a.nama || ""));
        break;
      default:
        sortedArray = DataSiswaXTKJ1;
    }
    setSortedData(sortedArray);
  };

  const handleSearch = (event) => {
    const query = event?.target?.value?.toLowerCase() || "";
    setSearchQuery(query);

    if (query) {
      const filteredData = DataSiswaXTKJ1.filter((student) => {
        if (!student) return false;
        const searchableFields = {
          nama: student.nama?.toString() || "",
          kelas: student.kelas?.toString() || "",
          nis: student.nis?.toString() || "",
          gender: student.gender?.toString() || "",
          absen: student.absen?.toString() || "",
        };

        return Object.values(searchableFields).some((value) =>
          value.toLowerCase().includes(query)
        );
      });
      setSortedData(filteredData);
    } else {
      setSortedData(DataSiswaXTKJ1);
    }
  };

  const renderStudentCards = () => {
    if (!Array.isArray(sortedData) || sortedData.length === 0) {
      return <p className="text-gray-500">No results found</p>;
    }

    return sortedData.map((student) => {
      if (!student || !student.nis) {
        return null;
      }
      return <CardSiswaTKJ key={student.nis} student={student} />;
    });
  };

  return (
    <div className="container mx-auto">
      <div className="flex  gap-10 mt-10 items-center">
        <SearchBar searchQuery={searchQuery} onSearch={handleSearch} />
        <SortByFilter onSort={handleSort} />
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {renderStudentCards()}
      </div>
    </div>
  );
};

export default CollectData10TKJ1;
