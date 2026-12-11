import Birthday from './Birthday.jsx';

function List({ birthdays, onDelete }) {
    return (
        <section>
            {birthdays.map((birthday) => (
                <Birthday key={birthday.id} birthday={birthday} onDelete={onDelete}/>
            ))}
        </section>
    )
}

export default List;