import React from 'react'

export default function App() {


  let processor = "AMD Ryzen 7"
  let image = "https://www.amd.com/content/dam/amd/en/images/products/processors/epyc/5513100-amd-epyc-sp7.jpg"
  let price = 5400
  let user = "Andria"

  return (
    <div>
      <div className="card">
        <img src={image} alt="" />
        <h2> {processor} </h2>
        <h5> {user} </h5>
        <p>Price: {price}₾ </p>
      </div>
    </div>
    
  )
}
