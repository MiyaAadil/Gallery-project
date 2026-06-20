import axios from "axios"
import { useEffect, useState } from "react"
import Card from "./Card";


const Gallery = () => {

    const [userdata, setUserdata] = useState([]);
    const [index, setIndex] = useState(2);

    const getData = async () => {
        const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
        setUserdata(response.data);
    }

    useEffect(() => {
    getData()
  }, [index])

    let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

    if (userdata.length > 0) {
        printUserData = userdata.map((elem, idx) => {
            return <div key={idx}>
                        <Card elem={elem} />
                   </div>
        })
    }

  return (
    <div className="text-white overflow-auto m-4">
        <h1 className="p-2 text-3xl font-bold mb-4">Image Gallery</h1>
        <div className="flex flex-wrap gap-10 mb-15">{printUserData}</div>

        <div className="flex justify-center items-center gap-5 mb-5 fixed -bottom-2 w-full">

            <button className="bg-amber-400 px-8 py-2 rounded-3xl cursor-pointer active:scale-95 transition-all transform-200" onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserdata([])
            }
          }} >Prev</button>

            <h2 className="font-bold">Page {index}</h2>

            <button className="bg-amber-400 px-8 py-2 rounded-3xl cursor-pointer active:scale-95 transition-all transform-200" onClick={() => {
            setUserdata([])

            setIndex(index + 1)

          }} >Next</button>
        </div>
    </div>
  )
}

export default Gallery;
