import { useState, useEffect } from 'react'
import { getBirthday } from '../birthdayUtils.js'

function Banner ({ birthdays, now}) {
    const [dismissed, setDismissed] = useState(
        () => JSON.parse(localStorage.getItem('dismissed')) ?? []
    )

    useEffect(() => {
        localStorage.setItem('dismissed', JSON.stringify(dismissed))
    }, [dismissed])

    const keyFor = (b) => `${b.id}-${now.getFullYear()}`

    const today = birthdays.filter(
        (b) => getBirthday(b, now).isToday && !dismissed.includes(keyFor(b))
    )

    if(today.length === 0) return null
    
    function handleDismissal() {
        setDismissed((prev) => [...prev, ...today.map(keyFor)])
    }
  return (
    <div className="banner" role="alert">
        Happy birthday to {today.map((b) => b.name).join(', ')}
        <button onClick={handleDismissal}>Dismiss</button>
    </div>
  )
}

export default Banner