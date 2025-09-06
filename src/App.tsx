
import {  useState } from 'react'
import './App.css'
import Api from './api'

function App() {

  type Clima = {
  latitude: number;
  longitude: number;
  timezone: string;
  current_weather: {
    temperature: number;
    weathercode: number;
    windspeed: number;
  };
  hourly?: {
    relative_humidity_2m: number[];
  };
};

const  [clima, setClima] = useState<Clima| null>([])
 const [CoordenaSeleccionada, setCoordenaSeleccionada] =  useState<number[]>([4.60971,74.08175])

const coordenadas = {
  "medellin": [6.245,-75.57151],
  "bogota": [4.60971,-74.08175],
  "new york" :[40.71427,-74.00597],
  "pekin":[39.9075,116.39723],
  "japon":[36.204824,138.252924],
}
const handlerOnchange = (e:React.ChangeEvent<HTMLSelectElement>) => {
const key = e.target.value as keyof typeof coordenadas; 
  const coordenadaPreseleccionada: number[] = coordenadas[key];
  setCoordenaSeleccionada(coordenadaPreseleccionada)
};

const getData = async ()=>{
 const respuesta = await Api(CoordenaSeleccionada<number[]>)
 if(respuesta) setClima(respuesta)
}

  return (
  <div className='container'>
    <section className='search'>
         <label>Escoger Ciudad</label>
          <select onChange={((e)=> handlerOnchange(e))} name="ciudad" id="ciudad" defaultValue="bogota">  
            <option value="medellin" >Medellin</option>
            <option value="bogota" >Bogota</option>
            <option value="new york" >New york</option>
            <option value="pekin" >Pekin</option>
             <option value="japon">Japon</option>
          </select>
          <button onClick={getData}>Buscar</button>
    </section>
    <section className='respuesta'>
       {
        Object.entries(clima).map(([key,value])=>(
          <>
         {  key === "current_weather" && (
              <>
                <p> temperatura :{(value as Clima).temperature}</p>
                <p> Clima:{(value as Clima).weathercode}</p>
              </>
          ) 
        }

         {
          key === "hourly" && (
             <p> Humedad :{(value as Clima).relative_humidity_2m[0]}</p>
            
          )
         }
          </>
          
        ))

        }
    </section>
    </div>
   
  )
}

export default App
