import { getBirthday, formatCountdown } from '../birthdayUtils.js'

function Birthday({ birthday, now, onDelete }) {
    const { msLeft, isToday } = getBirthday(birthday, now)
    const text = isToday ? `Happy Birthday ${birthday.name}!`: formatCountdown(msLeft)
    const initials = birthday.name
    .split(' ')
    .map((part) => part[0])
    .join('');

    return (
        <div className="person">
            <div className="avatar">{initials}</div>
        <div>
            <h3>{birthday.name}:</h3>
            <div>{text}</div>
        </div>
            <button onClick={() => onDelete(birthday.id)}>Delete</button>
        </div>
    )
}

export default Birthday;