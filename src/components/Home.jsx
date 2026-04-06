import { useEffect, useState } from "react";
import Footer from "./Footer";
import axios from "axios"


 const Home = () => {
const[data,setData]=useState([])
// useEffect(()=>{
//     fetch('http://localhost:3006/Product')
//     .then((res)=> res.json())
//     .then((resp)=>{
//          setData(resp)
//            console.log(resp);  
//     })
//     .catch((err)=>{
//        alert(err)
//     })
// },[])
useEffect(() => {
  const getData = async () => {
    try {
      const res = await axios.get("http://localhost:3006/Product");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  getData();
}, []);
  return (
    <div>
        {data.map((m)=>
        (
             <div className="card d-inline-block m-2 text-center" key={m.id} style={{width:"18rem"}}>
  <img src={m.image} style={{ height: "200px", objectFit: "contain" }} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{m.title}</h5>
    <p className="card-text">{m.price}</p>
    <a href="#" className="btn btn-primary">cart</a>
  </div>
</div>
          )
        )}
       
         <Footer/>
    </div>
  )
}
export default Home;