function Hello({ name }) {
  return <h2>Привіт, {name}!</h2>;
}

function App() {
  return (
    <div>
      <Hello name="Оксана" />
      <Hello name="Ігор" />
    </div>
  );
}






export default App;




