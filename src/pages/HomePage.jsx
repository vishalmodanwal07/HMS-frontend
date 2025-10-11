import React from 'react'
import toast from 'react-hot-toast'

function HomePage() {
  const h = ()=>{
    toast("Hello");
  }
  return (
    <div>
      <h1>this is home</h1>
      <button onClick={h}>Click</button>
    </div>
  )
}

export default HomePage
