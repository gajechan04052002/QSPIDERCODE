let App = () => {
  let a = 10;
  let b = 20;
  let myname = "Gajendiran";
  return (
    <div>
      <h1>hello world ! </h1>
      <img
        src="https://images.fineartamerica.com/images/artworkimages/mediumlarge/2/spiderman-3-painting-paul-meijering.jpg"
        alt="spiderman"
      />

      <div className="container">
        <h1>{a + b}</h1>
        <h1>{myname}</h1>
      </div>
    </div>
  );
};
export default App;
