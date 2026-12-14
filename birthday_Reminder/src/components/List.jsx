import Birthday from './Birthday.jsx';

function List({ birthdays, now, onDelete }) {
    return (
        <section>
            {birthdays.map((birthday) => (
                <Birthday key={birthday.id} birthday={birthday} now={now} onDelete={onDelete}/>
            ))}
        </section>
    )
}

export default List;