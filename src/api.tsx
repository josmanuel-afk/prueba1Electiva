import axios from "axios"

async function  Api(CoordenaSeleccionada:number[]) {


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

console.log(CoordenaSeleccionada[0],"pp")

     try {
          const res= await  axios.get<Clima>(`https://api.open-meteo.com/v1/forecast?latitude=${CoordenaSeleccionada[0]}&longitude=${CoordenaSeleccionada[1]}&hourly=temperature_2m,relative_humidity_2m,weathercode&current_weather=true&timezone=auto`);

    return res.data
            
    } catch (error) {
        console.log("error al consultar el api", error) 
    }
  }
export default Api

