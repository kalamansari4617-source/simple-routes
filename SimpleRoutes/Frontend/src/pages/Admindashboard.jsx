import { useEffect, useState } from "react";

function AdminDashboard() {

  const [packages, setPackages] = useState([]);

  const [formData, setFormData] = useState({

    trackingId: "",
    customerName: "",
    phoneNumber: "",
    address: "",
    latitude: "",
    longitude: "",
    assignedTo: "",
    paymentMode: "COD"

  });



  // LOAD PACKAGES
  const loadPackages = async () => {

    const response = await fetch(
      "http://localhost:5000/api/package/all"
    );

    const data = await response.json();

    setPackages(data.packages || []);

  };



  useEffect(() => {

    loadPackages();

  }, []);



  // CREATE PACKAGE
  const createPackage = async () => {

    await fetch(
      "http://localhost:5000/api/package/create",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(formData)
      }
    );

    alert("Package Created");

    loadPackages();

  };



  return (

    <div
      style={{
        padding: "30px",
        background: "#020617",
        minHeight: "100vh",
        color: "white"
      }}
    >

      <h1>
        EVORA ADMIN DASHBOARD
      </h1>


      {/* CREATE PACKAGE FORM */}

      <div
        style={{
          display: "grid",
          gap: "15px",
          maxWidth: "500px",
          marginTop: "30px"
        }}
      >

        <input
          placeholder="Tracking ID"

          onChange={(e) =>
            setFormData({
              ...formData,
              trackingId: e.target.value
            })
          }
        />


        <input
          placeholder="Customer Name"

          onChange={(e) =>
            setFormData({
              ...formData,
              customerName: e.target.value
            })
          }
        />


        <input
          placeholder="Phone Number"

          onChange={(e) =>
            setFormData({
              ...formData,
              phoneNumber: e.target.value
            })
          }
        />


        <input
          placeholder="Address"

          onChange={(e) =>
            setFormData({
              ...formData,
              address: e.target.value
            })
          }
        />


        <input
          placeholder="Latitude"

          onChange={(e) =>
            setFormData({
              ...formData,
              latitude: e.target.value
            })
          }
        />


        <input
          placeholder="Longitude"

          onChange={(e) =>
            setFormData({
              ...formData,
              longitude: e.target.value
            })
          }
        />


        <input
          placeholder="Assign Rider"

          onChange={(e) =>
            setFormData({
              ...formData,
              assignedTo: e.target.value
            })
          }
        />


        <button
          onClick={createPackage}
        >
          Create Package
        </button>

      </div>



      {/* PACKAGE LIST */}

      <div
        style={{
          marginTop: "50px"
        }}
      >

        <h2>
          All Packages
        </h2>


        {
          packages.map((item) => (

            <div
              key={item._id}

              style={{
                background: "#0f172a",
                padding: "20px",
                marginTop: "15px",
                borderRadius: "15px"
              }}
            >

              <h3>
                {item.trackingId}
              </h3>

              <p>
                {item.address}
              </p>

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

export default AdminDashboard;