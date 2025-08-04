import React from 'react'
import CollectData11TKJ1 from '../../../components/organisms/Collect Data XI/CollectData11TKJ1'
import bg from "../../../assets/Foto Kelas/11-TKJ1.jpg"

const XITKJ1 = () => {
  return (
      <div className='pt-16'>
      <div
        className="w-full md:min-h-[50vh] min-h-[55vh] lg:min-h-[50vh] xl:min-h-[59vh] bg-cover bg-center text-black bg-blend-multiply bg-black/45 flex justify-center items-center"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      >
        <div className="text-white text-left p-12 max-w-[90%] md:max-w-[80%] lg:max-w-[70%]">
          <h1 className="text-5xl md:text-7xl lg:text-6xl font-bold mt-0">
            Kelas XI TKJ 1
          </h1>
        </div>
      </div>
      {/* <CollectData10TKJ1/> */}
      <CollectData11TKJ1/>
    </div>
  )
}

export default XITKJ1