import { useState } from 'react'
import List from './components/List'
import Form from './components/Form'
import Clock from './components/Clock'
import data from './data'

function App() {
  const [birthdays, setBirthday] = useState(data)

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
        <h3>{birthdays.length} birthdays</h3>
        <List birthdays={birthdays} onDelete={deleteBirthday}/>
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
