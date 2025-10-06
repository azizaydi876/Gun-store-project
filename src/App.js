
import './App.css';
import axios from 'axios'
import { useState,useEffect } from 'react';
import AddGunForm from './AddGunForm';


function App() {
const [Guns,setGuns]=useState([])
const [search, setSearch] = useState("");
const bullets = [
  { name: "9mm Luger", caliber: "9mm", type: "Full Metal Jacket", price: 0.5 },
  { name: "5.56 NATO", caliber: "5.56mm", type: "Armor Piercing", price: 0.8 },
  { name: "7.62x39mm", caliber: "7.62mm", type: "Hollow Point", price: 1.0 },
  { name: "12 Gauge Shell", caliber: "12 Gauge", type: "Slug", price: 1.5 },
];



  const [view, setView] = useState("AddGun");

  const handleNewGun = async (e, newGun) => {
    e.preventDefault();
      try {
    const response = await axios.post("http://localhost:5000/api/addGun", {
      name: newGun.name,
      caliber: newGun.calibre,
      price: parseFloat(newGun.price), 
      categoryId: parseInt(newGun.categoryId),
    });
    setGuns(response.data)
    console.log("✅ Gun added:", response.data);


    alert("Gun added successfully!");

  } catch (error) {
    console.error("❌ Error adding gun:", error);
    alert("Failed to add gun. Check console.");
  }

  }

const fetchData=async()=>{
  try{
  const response=await axios.get("http://localhost:5000/api/getAllGuns")
  setGuns(response.data)
  console.log(response,"hell")
  }catch(error){
    console.log("Error")
  }

}



      
useEffect(()=>{
  fetchData()
},[])
const HandleDeleteGun=async(id)=>{
  try {
    const deleted=await axios.delete(`http://localhost:5000/api/deleteGun/${id}`)
    fetchData()
  } catch (error) {
    console.log("error to delete")
  }
}

const filteredGuns = Guns.filter(Guns =>
  Guns.name.toLowerCase().includes(search.toLowerCase())
);

    
  return (
  <>
  
      <nav className="navbar">
      <div className="navbar-logo">Gun Store</div>
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#guns">Guns</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
 <li>
  <button onClick={() => setView("Bullets")} className="nav-link-button">
    Guns
  </button>
</li>




 






<div className="gun-search-container">
  <input
    type="text"
    placeholder="Search guns by name..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <ul>
    {filteredGuns.length > 0 ? (
      filteredGuns.map(gun => (
        <li key={gun.id}>
          <strong>{gun.name}</strong> – {gun.caliber} – ${gun.price}
        </li>
      ))
    ) : (
      <p>No guns found.</p>
    )}
  </ul>
</div>


<div className="card-container">
  {Guns.map((element, index) => (
    <div key={index} className="card">
      <h3>{element.name}</h3>

      <div className="field"> 
        <label>Price: $</label>
        <input type="text" value={element.price} readOnly />
      </div>

      <div className="field">
        <label>Caliber:</label>
        <input type="text" value={element.caliber || element.calibre} readOnly />
      </div>

      <div className="field">
        <label>Category ID:</label>
        <input type="text" value={element.categoryId || element.categoryid} readOnly />
        <button onClick={()=>HandleDeleteGun(element.id)}>DELETE</button>

      </div>
    </div>
  ))}
</div>


<AddGunForm handleNewGun={handleNewGun} setView={setView} />
<div className="gallery">
  {[
    {src: '/colt.webp', alt: 'Colt'},
    {src: '/Glock-19-.jpg', alt: 'Glock 19'},
    {src: '/Heckler.jpeg', alt: 'Heckler & Koch'},
    {src: '/M1 carbine.jpeg', alt: 'M1 Carbine'},
    {src: '/M4 carbine.avif', alt: 'M4 Carbine'},
    {src: '/Mossburg.jpeg', alt: 'Mossberg'},
    {src: '/tommyGun.jpg', alt: 'Tommy Gun'},
  ].map((img, i) => (
    <figure className="card" key={i}>
      <img src={img.src} alt={img.alt} loading="lazy" />
      <figcaption>
        <span className="name">{img.alt}</span>
        <span className="badge">Tactical</span>
      </figcaption>
    </figure>
  ))}
</div>
<div id="guns" className="bullets-section">
  <h2>🔫 Gun Bullets</h2>

  {bullets.map((bullet, index) => (
    <div key={index} className="bullet-card">
      <h3>{bullet.name}</h3>
      <p>Caliber: {bullet.caliber}</p>
      <p>Type: {bullet.type}</p>
      <p>Price: ${bullet.price}</p>
    </div>
  ))}
</div>

  </>
  );
}

export default App;
