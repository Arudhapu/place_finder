import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Button from './component/Button'

function App() {
  const [userLocation, setUserLocation] = useState(null)
  const [places, setPlaces] = useState([])

    const locations = [
    { name: "Thrissur", lat: 10.5276, lng: 76.2144 },
    { name: "Kochi", lat: 9.9312, lng: 76.2673 },
    { name: "Calicut", lat: 11.2588, lng: 75.7804 },
    { name: "Palakkad", lat: 10.7867, lng: 76.6548 },
    { name: "Kannur", lat: 11.8745, lng: 75.3704 },
    { name: "Kottayam", lat: 9.5916, lng: 76.5222 },
    { name: "Alappuzha", lat: 9.4981, lng: 76.3388 },
    { name: "Kollam", lat: 8.8932, lng: 76.6141 },
    { name: "Trivandrum", lat: 8.5241, lng: 76.9366 },
    { name: "Wayanad", lat: 11.6854, lng: 76.1320 }
  ];

function toRad(value) {
  return (value * Math.PI) / 180;
}
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lng2 - lng1);
  const l1 = toRad(lat1);
  const l2 = toRad(lat2);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(l1) * Math.cos(l2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return d;
 
}

useEffect(() => {
  if (userLocation) {

    const placesWithDistance = locations.map((place) => ({
      ...place,
      distance: calculateDistance(
        userLocation.lat,
        userLocation.lng,
        place.lat,
        place.lng
      )
    }));

    placesWithDistance.sort(
      (a, b) => a.distance - b.distance
    );

    setPlaces(placesWithDistance);
  }
}, [userLocation]);


  return (
    <div className='flex flex-col justify-center items-center h-screen'>
      
      <Button setUserLocation={setUserLocation} />
      {userLocation && 
      <div className='p-4'>
         <p>Latitude : {userLocation.lat}</p>
         <p>Longitude : {userLocation.lng}</p>

      </div>
     }
   
      
  {userLocation && 
  <div>
    <h2 className='text-2xl p-2 font-bold'>Nearest Places</h2>

    <ul>
      {places.map((place) => (
        <li key={place.name}>
          {place.name} - {place.distance.toFixed(2)} km
        </li>
      ))}
    </ul>
  </div>
}

    </div>
  )
}

export default App
