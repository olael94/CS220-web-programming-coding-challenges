import Navbar from './Navbar/Navbar.jsx';

function App() {
  return (
    <>
      <Navbar
        options={[
          { path: '/', label: 'Home' },
          { path: '/about', label: 'About' },
          { path: '/contact', label: 'Contact' },
        ]}
      />
    </>
  );
}

export default App;
