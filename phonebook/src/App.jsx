import { useState } from 'react';
import Person from './componenet/Person';
const App = () => {
  const [persons, setPersons] = useState([{ name: 'Arto Hellas' }]);
  const [newName, setNewName] = useState('');

  const handleNameChange = event => {
    setNewName(event.target.value);
  };

  const addName = event => {
    event.preventDefault();
    if (
      persons.some(
        person =>
          person.name.toLocaleLowerCase() === newName.toLocaleLowerCase(),
      )
    ) {
      alert(`${newName} is already added to phonebook`);
      setNewName('');
    } else {
      const newPerson = { name: newName };
      setPersons(persons.concat(newPerson));
      setNewName('');
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input onChange={handleNameChange} value={newName} />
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
