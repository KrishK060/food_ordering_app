import logoImg from "../assets/logo.jpg";
export default function Headers() {
  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="restaurant logo"></img>
        <h1>REACT FOOD APP</h1>
      </div>
      <nav>
      <button>cart</button>
      </nav>

    </header>
  );
}
