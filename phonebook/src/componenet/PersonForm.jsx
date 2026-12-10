const PersonForm = ({ newPerson, handlePersonChange, addPerson }) => {
  return (
    <div>
      <h2>Add a new</h2>

      <form onSubmit={addPerson}>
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
  );
};

export default PersonForm;
