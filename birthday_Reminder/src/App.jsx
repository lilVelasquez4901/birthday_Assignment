import { useState, useEffect } from 'react'
import List from './components/List'
import Form from './components/Form'
import Clock from './components/Clock'
import Banner from './components/Banner'
import data from './data'

function App() {
  const [birthdays, setBirthday] = useState(
    () => JSON.parse(localStorage.getItem('birthdays')) ?? data
  )

  useEffect(() => {
    localStorage.setItem('birthdays', JSON.stringify(birthdays))
  }, [birthdays])

  const [now, setNow] = useState(new Date())

  useEffect(() => {
      const id = setInterval(() => setNow(new Date()), 1000)
      return () => clearInterval(id)
    }, [])
  function addBirthday(birthday){
    setBirthday((prev) => [...prev, birthday])
  }

  function deleteBirthday(id){
    setBirthday((prev) => prev.filter((b) => b.id !== id))
  }
  return (
    <>
      <div>
        <Clock />
      </div>
      <main className="container">
        <Banner birthdays={birthdays} now={now} />
        <h3>{birthdays.length} birthdays</h3>
        <List birthdays={birthdays} now={now} onDelete={deleteBirthday}/>
        {birthdays.length > 0 ? (
          <button onClick={() => setBirthday([])}>Clear all</button>
        ) : (
          <button onClick={() => setBirthday(data)}>Refresh</button>
        )}
      </main>
      <Form onAdd={addBirthday}/>
    </>
  )
}
export default App
