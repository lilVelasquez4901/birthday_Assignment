import { useState, useEffect } from 'react'

const Clock = () => {
    const [time, setTime] = useState(new Date())
    useEffect(() => {
      console.log("start")
      const id = setInterval(() => {
        console.log("tick")
        setTime(new Date())
      }, 1000);

      return () => {
        console.log("stop")
        clearInterval(id)
    }
  }, [])

  return (
    <>
    <h1>{time.toLocaleDateString()}</h1>
    <h1>{time.toLocaleTimeString()}</h1>
    </>
  )
}

export default Clock