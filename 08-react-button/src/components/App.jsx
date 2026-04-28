import Button from './Button/Button.jsx';

function handleClick() {
  console.log('Button clicked');
}

function App() {
  return (
    <>
      <div className={'container'}>
        <Button onClick={handleClick}>Click me</Button>
      </div>
    </>
  );
}

export default App;
