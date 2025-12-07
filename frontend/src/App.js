import React, {useEffect, useState} from 'react';
import axios from 'axios';
import ProductCard from './components/ProductCard';
import ProductDetails from './components/ProductDetails';
import EnquiryForm from './components/EnquiryForm';

export default function App(){
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState(null);
  const [showEnquiryFor, setShowEnquiryFor] = useState(null);

  useEffect(()=>{ fetchProducts(); },[page, search, category]);

  async function fetchProducts(){
    const res = await axios.get(`/api/products?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`);
    setProducts(res.data.products);
    setTotal(res.data.total);
  }

  return <div className="app">
    <div className="header">
      <h1>Product Showcase</h1>
      <div style={{textAlign:'right'}}>
        <div>Simple demo app</div>
      </div>
    </div>

    <div className="controls">
      <input placeholder="Search by name" value={search} onChange={e=>{setSearch(e.target.value); setPage(1);}} />
      <select value={category} onChange={e=>{setCategory(e.target.value); setPage(1);}}>
        <option value="">All categories</option>
        <option>Audio</option>
        <option>Home</option>
        <option>Wearables</option>
        <option>Office</option>
      </select>
    </div>

    <div className="products" role="list">
      {products.map(p => <ProductCard key={p.id} product={p} onView={()=>setSelected(p)} onEnquire={()=>setShowEnquiryFor(p)} />)}
    </div>

    <div className="pagination">
      <button onClick={()=>setPage(s=>Math.max(1,s-1))} disabled={page===1}>Prev</button>
      <div>Page {page} — {total} items</div>
      <button onClick={()=>setPage(s=>s+1)} disabled={page*limit>=total}>Next</button>
    </div>

    {selected && <ProductDetails productId={selected.id} onClose={()=>setSelected(null)} onEnquire={p=>{setShowEnquiryFor(p); setSelected(null);}} />}

    {showEnquiryFor && <EnquiryForm product={showEnquiryFor} onClose={()=>setShowEnquiryFor(null)} />}
  </div>
}