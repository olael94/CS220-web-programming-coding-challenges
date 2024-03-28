import Dropdown from './Dropdown/Dropdown.jsx';

function App() {
  const handlePreview = () => {
    console.log('Preview');
  };

  const handleEdit = () => {
    console.log('Edit');
  };

  const handleClone = () => {
    console.log('Clone');
  };

  const handleDelete = () => {
    console.log('Delete');
  };

  return (
    <>
      <Dropdown onPreview={handlePreview} onEdit={handleEdit} onClone={handleClone} onDelete={handleDelete} />
    </>
  );
}

export default App;
