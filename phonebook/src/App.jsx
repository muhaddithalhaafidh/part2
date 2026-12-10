import { useState } from 'react';
import Person from './componenet/Person';
const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456' },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 },
  ]);
  const [newPerson, setNewPerson] = useState({ name: '', number: '' });
  const [filterName, setFilterName] = useState('');

  const personsToShow = filterName
    ? persons.filter(person =>
        person.name.toLowerCase().includes(filterName.toLowerCase()),
      )
    : persons;

  const handleFilterChange = event => {
    setFilterName(event.target.value);
  };

  const handlePersonChange = event => {
    setNewPerson({ ...newPerson, [event.target.name]: event.target.value });
  };

  const addName = event => {
    event.preventDefault();
    if (
      persons.some(
        person => newPerson.name.toLowerCase() === person.name.toLowerCase(),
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

      <div>
        filter shown with{' '}
        <input
          onChange={handleFilterChange}
          value={filterName}
          name='filterName'
        />
      </div>

      <div>
        <h2>Add a new</h2>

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
      </div>

      <div>
        <h2>Numbers</h2>
        {personsToShow.map(person => (
          <Person key={person.name} person={person} />
        ))}
      </div>
    </div>
  );
};

export default App;
