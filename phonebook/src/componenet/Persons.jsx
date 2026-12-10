import Person from './Person';

const Persons = ({ personsToShow }) => {
  return (
    <div>
      <h2>Numbers</h2>
      {personsToShow.map(person => (
        <Person key={person.name} person={person} />
      ))}
    </div>
  );
};

export default Persons;
