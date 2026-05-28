import { useEffect, useState } from "react";
import "../App.css";

function Admin() {

const [packages,setPackages] = useState([]);

useEffect(()=>{

fetch("http://localhost:5000/api/package/all")
.then((res)=>res.json())
.then((data)=>{

setPackages(data.packages || []);

});

},[]);

return(

<div className="App">

<h1 className="mainTitle">
EVORA ADMIN
</h1>

<p className="subTitle">
Manage Deliveries
</p>

<div className="routeCards">

{
packages.map((item)=>(

<div
className="card"
key={item._id}
>

<h3>{item.trackingId}</h3>

<p>{item.address}</p>

<p>
Rider:
{" "}
{item.assignedTo}
</p>

<p>
Status:
{" "}
{item.status}
</p>

</div>

))
}

</div>

</div>

);

}

export default Admin;