import Navbar from "./components/Navbar";
import Formulario  from "./components/Formulario";  
import Footerr from "./components/Footerr";

function App() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
       <Formulario/>
      </main>
      <footer>
        <Footerr/>
      </footer>
    </>
  );
}

export default App;
