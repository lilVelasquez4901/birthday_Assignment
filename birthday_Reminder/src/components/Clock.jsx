import { useState, useEffect } from 'react'

const Clock = () => {
    const [time, setTime] = useState(new Date())
    useEffect(() => {
      const id = setInterval(() => {
        setTime(new Date())
      }, 1000);
      return () => {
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