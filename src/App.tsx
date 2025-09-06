
import { useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

const  [clima, setClima] = useState([])
 const [CoordenaSeleccionada, setCoordenaSeleccionada] =  useState<number[]>([4.60971,74.08175])

const coordenadas = {
  "medellin": [6.245,75.57151],
  "bogota": [4.60971,74.08175],
  "new york" :[40.71427,74.00597],
  "pekin":[39.9075,116.39723],
  "japon":[36.204824,138.252924],
}
  

const handlerOnchange = (e:React.ChangeEvent<HTMLSelectElement>) => {
const key = e.target.value as keyof typeof coordenadas; 
  const coordenadaPreseleccionada: number[] = coordenadas[key];
  setCoordenaSeleccionada(coordenadaPreseleccionada)
  console.log("hechoopp")
};

  const handlerBd =()=>{
     try {
            axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${CoordenaSeleccionada[0]}&longitude=${CoordenaSeleccionada[1]}&hourly=temperature_2m,relative_humidity_2m,weathercode
&current_weather=true
&timezone=auto`)
        .then((res)=>{
            setClima(res.data)
            console.log("hechooo")    
        })        
    } catch (error) {
        console.log("error al consultar el api", error) 
    }
  }



  type Clima = {
  latitude: number;
  longitude: number;
  timezone: string;
  current_weather: {
    temperature: number;
    weathercode: number;
    windspeed: number;
  };
};

console.log(clima)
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
          <button onClick={handlerBd}>Buscar</button>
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
