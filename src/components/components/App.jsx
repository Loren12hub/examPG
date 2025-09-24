import { useState, useEffect } from "react";
import { Crear } from "./components/crear";
import { Listado } from "./components/listado";
import "./App.css";

function App() {
 
  const [listadoState, setListadoState] = useState([]);

  // notas
  useEffect(() => {
    console.log("cargando");
    obtenerNotas();
  }, []);

  // localStorage
  const obtenerNotas = () => {
    let notas = localStorage.getItem("notas");
    
    if (notas) {
      let notasArray = JSON.parse(notas);
      console.log("notas local stirage", notasArray);
      setListadoState(notasArray);
    } else {
      console.log("no hay njotas");
      setListadoState([]);
    }
  };

  return (
    <div className="layout">
     /*cabecera*/
      <header className="header">
        <h1>Gestr de tareas</h1>
      </header>

    //comt principal
      <section className="content">
       
        <Listado 
          listadoState={listadoState} 
          setListadoState={setListadoState} 
        />
      </section>

      /* notas*/
      <aside className="lateral">
        <Crear setListadoState={setListadoState} />
      </aside>

      /*pagina*/
      <footer className="footer">
        &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;