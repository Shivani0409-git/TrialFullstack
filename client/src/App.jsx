import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {

  const [items, setItems] = useState([]);

  //to fetch data from server
  useEffect(()=>{
    const fetchItems = async ()=>{
    const res = await fetch('http://localhost:3000')
    const data = await res.json()
    setItems(data);
    console.log(data);
    }
    fetchItems();
  },[])

  return (
    
   <>
   <h1>edfdrvf</h1>
   {items.map(i =>(
    <p>{i.name}, {i.description}</p>
   ))}
   </>
  )
}

export default App
