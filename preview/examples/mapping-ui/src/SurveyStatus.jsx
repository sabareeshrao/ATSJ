import {useEffect,useState} from "react";
export default function SurveyStatus({id}) {
 const [state,setState]=useState({loading:true});
 useEffect(()=>{
   const abort=new AbortController();
   setState({loading:true});
   fetch("/api/surveys/"+encodeURIComponent(id),{signal:abort.signal})
     .then(r=>{if(!r.ok)throw Error("Survey unavailable: "+r.status);return r.json()})
     .then(data=>setState({data}))
     .catch(e=>{if(e.name!=="AbortError")setState({error:e.message})});
   return ()=>abort.abort();
 },[id]);
 if(state.loading)return <p>Loading…</p>;
 if(state.error)return <p role="alert">{state.error}</p>;
 return <section>{state.data.name} · {state.data.status}</section>;
}
