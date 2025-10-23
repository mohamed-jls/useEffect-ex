import { useEffect, useState } from "react"

const Popup = () => {

    const [count , setCount] = useState(0)


    useEffect(()=>{
        console.log('count : ', count);

        return ()=>console.log('component unmounted')
    }, [])


  return (
    <div className="popup">
        this is a pop up

        <button onClick={()=>setCount(count + 1)}>count: {count}</button>
    </div>
  )
}

export default Popup