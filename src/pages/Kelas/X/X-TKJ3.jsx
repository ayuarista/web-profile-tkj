import React from 'react'
import CollectDataTKJ3 from '../../../components/organisms/Collect Data X/CollectData10TKJ3'
import bg from "../../../assets/Foto Kelas/10-TKJ3.jpg"
const XTKJ3 = () => {
  return (
    <div>
       <div className='pt-16'>
      <div
        className="w-full md:min-h-[50vh] min-h-[55vh] lg:min-h-[50vh] xl:min-h-[59vh] bg-cover bg-center text-black bg-blend-multiply bg-black/45 flex justify-center items-center"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      >
        <div className="text-white text-left p-12 max-w-[90%] md:max-w-[80%] lg:max-w-[70%]">
          <h1 className="text-5xl md:text-7xl lg:text-6xl font-bold mt-0">
            Siswa X TKJ 3
          </h1>
        </div>
      </div>
        <CollectDataTKJ3/>
    </div>
    </div>
  )
}

export default XTKJ3