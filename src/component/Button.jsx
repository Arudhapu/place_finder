export default function Button({setUserLocation}){
    const getUserLocation = () => {
        navigator.geolocation.getCurrentPosition((position)=>{
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        });  
    }

    return(
        <div>
        <button onClick={getUserLocation} className="border-2 bg-blue-300 rounded ">Get My Location</button>
        </div>
    )
}