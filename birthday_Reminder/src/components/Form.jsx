import { useState } from 'react'

function Form({ onAdd }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!name.trim() || !date || !time) {
        setError('All fields must be filled out.')
        return
    }

    onAdd({ id: crypto.randomUUID(), name: name.trim(), date, time })
    setName('')
    setDate('')
    setTime('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Date
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        Time
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)}/>
      </label>
      <button type="submit">Add</button>
      {error && <p>{error}</p>}
    </form>
  )
}

export default Form;