import React from "react";

export function Listado(props) {
  // elimina una nota
  const eliminarNota = (id) => {
    
    const confirmar = window.confirm("Eliminar nita");
    
    if (!confirmar) {
      return;
    }

    // obtener notass
    let notas = JSON.parse(localStorage.getItem("notas")) || [];
    
    //
    let notasActualizadas = notas.filter(nota => nota.id !== id);
    
    // local starge
    localStorage.setItem("notas", JSON.stringify(notasActualizadas));
    
    props.setListadoState(notasActualizadas);
    
    console.log(`Nota con ID ${id} eliminada. Notas restantes:`, notasActualizadas);
  };

  return (
    <div className="listado">
      <h2> notad ({props.listadoState ? props.listadoState.length : 0})</h2>
      

      {(!props.listadoState || props.listadoState.length === 0) && (
        <div className="no-notas">
         
        </div>
      )}

      /*listado de notas*/
      {props.listadoState && props.listadoState.map(nota => {
        return (
          <article key={nota.id} className="nota-item">
            <div className="nota-header">
              <h3>{nota.titulo}</h3>
              <span className={`estatus ${nota.estatus}`}>
                {nota.estatus}
              </span>
            </div>
            
            <div className="nota-contenido">
              <p>{nota.contenido}</p>
            </div>
            
            <div className="nota-footer">
              <span className="fecha"> {nota.fecha}</span>
              
    
              <button 
                className="delete"
                onClick={() => eliminarNota(nota.id)}
              >
            
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}