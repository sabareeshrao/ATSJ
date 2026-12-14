import {useEffect,useState} from 'react';
export default function ProjectCard(){
  const [project,setProject]=useState(null);
  const [error,setError]=useState('');
  useEffect(()=>{fetch('/api/projects/SUR-101')
    .then(r=>{if(!r.ok)throw Error('Project unavailable');return r.json();})
    .then(setProject).catch(e=>setError(e.message));},[]);
  if(error)return <p>{error}</p>;
  return project ? <article><h2>{project.name}</h2><p>{project.id} · {project.status}</p></article> : <p>Loading…</p>;
}
