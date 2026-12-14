import {useEffect, useState} from "react";
import {MapContainer, Marker, Popup, TileLayer} from "react-leaflet";
export default function SurveyMap() {
  const [surveys, setSurveys] = useState([]);
  useEffect(() => { fetch("/api/surveys")
    .then(r => { if (!r.ok) throw Error("API failed"); return r.json(); })
    .then(setSurveys).catch(console.error); }, []);
  return <MapContainer center={[17.385,78.4867]} zoom={12} style={{height: 360}}>
    <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      attribution="&copy; OpenStreetMap contributors"/>
    {surveys.map(s => <Marker key={s.id} position={[s.latitude,s.longitude]}>
      <Popup>{s.name} · {s.status}</Popup>
    </Marker>)}
  </MapContainer>;
}
