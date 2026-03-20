import { useState } from 'react'
import './App.css'
import Boton from './components/Botons'
import InputText from './components/InputText'


function App() {


  const [numer1, setNumero1] = useState(0)
  const [numer2, setNumero2] = useState(0)
  const [resultado, setResultado] = useState(0)

  const sumar = () => {
    console.log(numer1)
    let suma = parseFloat(numer1) + parseFloat(numer2)
    setResultado(suma)
  }

  const multiplicar = () => {
    console.log(numer1)
    let multi = parseFloat(numer1) * parseFloat(numer2)
    setResultado(multi)
  }

  const dividir = () => {
    console.log(numer1)
    let division = parseFloat(numer1) / parseFloat(numer2)
    setResultado(division)
  }

  const resta = () => {
    console.log(numer1)
    let restar = parseFloat(numer1) - parseFloat(numer2)
    setResultado(restar)
  }

  const [tarea, setTarea] = useState("");
  const [listado, setListado] = useState([])

  const agregarTarea = () => {
    if (tarea.trim() !== "") {
      setListado([...listado, { texto: tarea, completada: false }]);
      setTarea("");
    }
  }

  const toggleTarea = (index) => {
    const nuevoListado = [...listado];
    nuevoListado[index].completada = !nuevoListado[index].completada;
    setListado(nuevoListado);
  }

  const eliminarTarea = (index) => {
    const nuevoListado = listado.filter((_, i) => i !== index);
    setListado(nuevoListado); 
  }

  return (
    <>
      <h1>Calculadora</h1>
      <InputText
        label="Ingrese numero 1"
        value={numer1}
        onChange={(event) => setNumero1(event.target.value)}
        type="number"
      />
      <InputText
        label="Ingrese numero 2"
        value={numer2}
        onChange={(event) => setNumero2(event.target.value)}
        type="number"
      />
      <Boton
        label="Sumar"
        onClick={sumar}
      />
      <Boton
        label="Multiplicar"
        onClick={multiplicar}
      />
      <Boton
        label="Dividir"
        onClick={dividir}
      />

      <Boton
        label="restar"
        onClick={resta}
      />

      <h2>Resultado: {resultado}</h2>

      <h1>TODO LIST:</h1>

      <InputText
        label="Ingrese tarea"
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        type="text"
      />
      <Boton
        label="Agregar"
        onClick={agregarTarea}
      />

      <ul>
        {listado.map(({ texto, completada }, index) => (
          <li key={index} className={completada ? 'completada' : ''}>
            {texto}
            <button onClick={() => toggleTarea(index)}>
              {completada ? 'Desmarcar' : 'Completar'}
            </button>
            <button onClick={() => eliminarTarea(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>

    </>
  )
}

export default App