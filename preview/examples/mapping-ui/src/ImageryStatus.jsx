import {useEffect,useState} from "react";
export default function ImageryStatus({id}) {
 const [items,setItems]=useState([]),[error,setError]=useState("");
 useEffect(()=>{
  const c=new AbortController();
  setItems([]);setError("");
  fetch("/api/surveys/"+encodeURIComponent(id)+"/imagery",{signal:c.signal})
   .then(r=>{if(!r.ok)throw Error("Imagery unavailable");return r.json()})
   .then(setItems).catch(e=>{if(e.name!=="AbortError")setError(e.message)});
  return ()=>c.abort();
 },[id]);
 return <aside>{error&&<p role="alert">{error}</p>}
  {items.map(x=><div key={x.objectKey}>{x.objectKey} · {x.status}</div>)}
 </aside>;
}
