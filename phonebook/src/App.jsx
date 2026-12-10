import { useState } from 'react';
import Person from './componenet/Person';
const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456' },
  ]);
  const [newPerson, setNewPerson] = useState({ name: '', number: '' });

  const handlePersonChange = event => {
    setNewPerson({ ...newPerson, [event.target.name]: event.target.value });
  };

  const addName = event => {
    event.preventDefault();
    if (
      persons.some(
        person =>
          newPerson.name.toLocaleLowerCase() ===
          person.name.toLocaleLowerCase(),
      )
    ) {
      alert(`${newPerson.name} is already added to phonebook`);
      setNewPerson({ name: '', number: '' });
    } else {
      setPersons(persons.concat(newPerson));
      setNewPerson({ name: '', number: '' });
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name:{' '}
          <input
            onChange={handlePersonChange}
            value={newPerson.name}
            name='name'
          />
        </div>
        <div>
          number:{' '}
          <input
            onChange={handlePersonChange}
            value={newPerson.number}
            name='number'
          />
        </div>
        <div>
          <button type='submit'>add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {persons.map(person => (
          <Person key={person.name} person={person} />
        ))}
      </div>
    </div>
  );
};

export default App;
