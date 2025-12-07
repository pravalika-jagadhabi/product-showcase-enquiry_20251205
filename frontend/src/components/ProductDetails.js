import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function ProductDetails({productId, onClose, onEnquire}){
  const [product, setProduct] = useState(null);
  useEffect(()=>{ axios.get('/api/products/'+productId).then(r=>setProduct(r.data)); },[productId]);
  if(!product) return null;
  return <div className="modal" role="dialog" aria-modal="true">
    <div className="modal-content">
      <button onClick={onClose}>Close</button>
      <h2>{product.name}</h2>
      <img src={product.image_url} alt={product.name} style={{width:'100%',maxHeight:400,objectFit:'contain'}} />
      <p>{product.long_desc}</p>
      <div><strong>${product.price}</strong></div>
      <button onClick={()=>onEnquire(product)}>Enquire about this</button>
    </div>
  </div>;
}