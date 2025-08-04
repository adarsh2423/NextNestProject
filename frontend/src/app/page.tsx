'use client';
import { useState, useEffect } from 'react';

function Home() {
  const [msg, setMsg] = useState('');
  const [read, setRead] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');

  const handleSubmit = async () => {
    const res = await fetch('http://localhost:5000/hello',{
      method: 'POST',
      headers:{
        'content-type': 'application/json'
      },
      body: JSON.stringify({name, city})
    });
    const data = await res.text();
        console.log(data);
        setMsg(data);
  }

  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <h1 className='text-4xl font-bold p-2'>Welcome!!</h1>
      <input className='border p-2 rounded-lg m-2' placeholder='Enter your name' value={name} onChange={(e) => { setName(e.target.value) }} />
      <input className='p-2 m-2 rounded-lg border' placeholder='Enter your city' value={city} onChange={(e)=>setCity(e.target.value)}/>
      <button className='bg-blue-500 text-white p-2 rounded-lg m-2' onClick={() => {
        setRead(prev => !prev);
        handleSubmit();
      }}>Mark as Read</button>
      {read && <p className='text-green-500'>{msg}</p>}
    </div>
  )
}

export default Home;