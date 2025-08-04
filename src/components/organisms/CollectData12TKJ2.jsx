import React, { useState } from "react";
import SearchBar from "../molecules/SearchBar";
import SortByFilter from "../molecules/SortByFilter";
import CardSiswa12TKJ2 from "../molecules/CardSiswaTKJ";
import DataSiswaXIITKJ2 from "../../Data/XII TKJ/DataSiswaXIITKJ2";

const CollectData12TKJ2 = () => {
  const [sortedData, setSortedData] = useState(DataSiswaXIITKJ2);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSort = (option) => {
    let sortedArray = [...DataSiswaXIITKJ2];
    switch (option) {
      case "absen-desc":
        sortedArray.sort((a, b) => (b.absen || 0) - (a.absen || 0));
        break;
      case "absen-asc":
        sortedArray.sort((a, b) => (a.absen || 0) - (b.absen || 0));
        break;
      case "gender-male":
        sortedArray = sortedArray.filter((student) => student?.gender === "Laki-Laki");
        break;
      case "gender-female":
        sortedArray = sortedArray.filter((student) => student?.gender === "Perempuan");
        break;
      case "nama-az":
        sortedArray.sort((a, b) => (a.nama || "").localeCompare(b.nama || ""));
        break;
      case "nama-za":
        sortedArray.sort((a, b) => (b.nama || "").localeCompare(a.nama || ""));
        break;
      default:
        sortedArray = DataSiswaXIITKJ2;
    }
    setSortedData(sortedArray);
  };

  const handleSearch = (event) => {
    const query = event?.target?.value?.toLowerCase() || "";
    setSearchQuery(query);

    if (query) {
      const filteredData = DataSiswaXIITKJ2.filter((student) => {
        if (!student) return false;

        const searchableFields = {
          nama: student.nama?.toString() || "",
          kelas: student.kelas?.toString() || "",
          nis: student.nis?.toString() || "",
          gender: student.gender?.toString() || "",
          absen: student.absen?.toString() || ""
        };

        return Object.values(searchableFields).some(value => 
          value.toLowerCase().includes(query)
        );
      });
      setSortedData(filteredData);
    } else {
      setSortedData(DataSiswaXIITKJ2);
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
      return <CardSiswa12TKJ2 key={student.nis} student={student} />;
    });
  };

  return (
    <div className="container mx-auto">
      <div className="flex  gap-10 mt-10 items-center">
        <SearchBar searchQuery={searchQuery} onSearch={handleSearch} />
        <SortByFilter onSort={handleSort} />
      </div>

      <div className="mt-6">
        {renderStudentCards()}
      </div>
    </div>
  );
};

export default CollectData12TKJ2;