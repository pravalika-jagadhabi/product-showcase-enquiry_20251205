import React from 'react';
export default function ProductCard({product, onView, onEnquire}){
  return <div className="card" role="listitem" aria-label={product.name}>
    <img src={product.image_url} alt={product.name} />
    <div className="details">
      <h3>{product.name}</h3>
      <div>{product.short_desc}</div>
      <div><strong>${product.price}</strong></div>
      <div style={{marginTop:8}}>
        <button onClick={onView}>View</button>
        <button onClick={onEnquire} style={{marginLeft:8}}>Enquire</button>
      </div>
    </div>
  </div>;
}