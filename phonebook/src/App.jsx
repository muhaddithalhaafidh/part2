import { useState } from 'react';

import Persons from './componenet/Persons';
import Filter from './componenet/Filter';
import PersonForm from './componenet/PersonForm';

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456' },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 },
  ]);
  const [newPerson, setNewPerson] = useState({ name: '', number: '' });
  const [filterName, setFilterName] = useState('');

  const handleFilterChange = event => {
    setFilterName(event.target.value);
  };

  const personsToShow = filterName
    ? persons.filter(person =>
        person.name.toLowerCase().includes(filterName.toLowerCase()),
      )
    : persons;

  const handlePersonChange = event => {
    setNewPerson({ ...newPerson, [event.target.name]: event.target.value });
  };

  const addPerson = event => {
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

      <Filter filterName={filterName} handleFilterChange={handleFilterChange} />

      <PersonForm
        newPerson={newPerson}
        handlePersonChange={handlePersonChange}
        addPerson={addPerson}
      />

      <Persons personsToShow={personsToShow} />
    </div>
  );
};

export default App;
