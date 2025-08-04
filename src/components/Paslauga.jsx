const Paslauga = ({ pavadinimas, aprasymas }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <h4>{pavadinimas}</h4>
      <p>{aprasymas}</p>
    </div>
  );
};

export default Paslauga;
