const Filter = ({ filterName, handleFilterChange }) => {
  return (
    <div>
      filter shown with{' '}
      <input
        onChange={handleFilterChange}
        value={filterName}
        name='filterName'
      />
    </div>
  );
};

export default Filter;
