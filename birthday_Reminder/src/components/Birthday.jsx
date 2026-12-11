import { getBirthday, formatCountdown } from '../birthdayUtils.js'

function Birthday({ birthday, now, onDelete }) {
    const { msLeft, isToday } = getBirthday(birthday, now)
    const text = isToday ? "Today" : formatCountdown(msLeft)

    return (
        <div>
            <span>{birthday.name}: {text}</span>
            <button onClick={() => onDelete(birthday.id)}>Delete</button>
            </div>
    )
}

export default Birthday;