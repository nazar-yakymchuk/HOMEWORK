function Fruits() {
const fruits = ["Яблуко","Банан","Апельсин"];

return (
<ul>
      {fruits.map((fruit) => (
<li key={fruit}>{fruit}</li>
      ))}
</ul>
  );
}

export default Frukti;
