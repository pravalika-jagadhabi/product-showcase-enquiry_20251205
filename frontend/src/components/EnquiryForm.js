import React, {useState} from 'react';
import axios from 'axios';
export default function EnquiryForm({product, onClose}){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [phone,setPhone]=useState(''); const [message,setMessage]=useState('');
  const [errors,setErrors]=useState({});
  const [success,setSuccess]=useState(false);

  function validate(){
    const e = {};
    if(!name) e.name = 'Name is required';
    if(!email) e.email = 'Email is required';
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Email is invalid';
    if(!message) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length===0;
  }

  async function submit(evs){
    evs.preventDefault();
    if(!validate()) return;
    try{
      await axios.post('/api/enquiries',{ product_id: product.id, name, email, phone, message });
      setSuccess(true);
    }catch(err){
      alert('Failed to submit enquiry: '+(err.response?.data?.error||err.message));
    }
  }

  if(success) return <div className="modal"><div className="modal-content"><h3>Thanks — enquiry sent</h3><p>We will contact you soon.</p><button onClick={onClose}>Close</button></div></div>;

  return <div className="modal" role="dialog" aria-modal="true">
    <div className="modal-content">
      <button onClick={onClose}>Close</button>
      <h3>Enquire about: {product.name}</h3>
      <form onSubmit={submit}>
        <div className="form-row"><label>Name*</label><input value={name} onChange={e=>setName(e.target.value)} /><div style={{color:'red'}}>{errors.name}</div></div>
        <div className="form-row"><label>Email*</label><input value={email} onChange={e=>setEmail(e.target.value)} /><div style={{color:'red'}}>{errors.email}</div></div>
        <div className="form-row"><label>Phone</label><input value={phone} onChange={e=>setPhone(e.target.value)} /></div>
        <div className="form-row"><label>Message*</label><textarea value={message} onChange={e=>setMessage(e.target.value)} /></div>
        <div style={{color:'red'}}>{errors.message}</div>
        <button type="submit">Send Enquiry</button>
      </form>
    </div>
  </div>;
}