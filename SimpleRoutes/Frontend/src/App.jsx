import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import L from "leaflet";

import { useEffect, useState } from "react";
import { getDistance } from "geolib";

import "./App.css";



function Routing({
  sortedPackages,
  riderLocation,
  setRouteInfo
}) {

  const map = useMap();

  useEffect(() => {

    if (sortedPackages.length < 1) return;

    const waypoints = [

      L.latLng(
        riderLocation.latitude,
        riderLocation.longitude
      ),

      ...sortedPackages.map((item) =>
        L.latLng(
          Number(item.latitude),
          Number(item.longitude)
        )
      )

    ];

    const routingControl = L.Routing.control({

      waypoints,

      routeWhileDragging: false,
      addWaypoints: false,
      show: false,
      fitSelectedRoutes: true,

      plan: L.Routing.plan(
        waypoints,
        {
          createMarker: () => null
        }
      ),

      router: L.Routing.osrmv1({
        serviceUrl:
          "https://router.project-osrm.org/route/v1"
      }),

      lineOptions: {
        styles: [
          {
            color: "#2563eb",
            weight: 5,
            opacity: 0.8
          }
        ]
      }

    }).addTo(map);

    routingControl.on(
      "routesfound",
      function (e) {

        const routes = e.routes;

        if (routes.length > 0) {

          const summary = routes[0].summary;

          setRouteInfo({

            distance:
              (
                summary.totalDistance / 1000
              ).toFixed(2),

            time:
              Math.ceil(
                summary.totalTime / 60
              )

          });

        }

      }
    );

    const container =
      document.querySelector(
        ".leaflet-routing-container"
      );

    if (container) {
      container.style.display = "none";
    }

    return () => {

      try {

        map.removeControl(
          routingControl
        );

      } catch (error) {

        console.log(error);

      }

    };

  }, [map, sortedPackages]);

  return null;

}



function FitBounds({
  sortedPackages,
  riderLocation
}) {

  const map = useMap();

  useEffect(() => {

    if (sortedPackages.length === 0) return;

    const bounds = [

      [
        riderLocation.latitude,
        riderLocation.longitude
      ],

      ...sortedPackages.map((item) => [
        Number(item.latitude),
        Number(item.longitude)
      ])

    ];

    map.fitBounds(bounds, {
      padding: [50, 50]
    });

  }, [map, sortedPackages]);

  return null;

}



function App() {

  const [routeInfo, setRouteInfo] = useState({});
  const [packages, setPackages] = useState([]);

  const [tripStarted, setTripStarted] =
    useState(false);

  const [otpInputs, setOtpInputs] =
    useState({});

  const riderName = "Rider001";

  const [riderLocation, setRiderLocation] =
    useState({

      latitude: 19.0760,
      longitude: 72.8777

    });



  useEffect(() => {

    let watchId;

    if (navigator.geolocation) {

      watchId =
        navigator.geolocation.watchPosition(

          (position) => {

            setRiderLocation({

              latitude:
                position.coords.latitude,

              longitude:
                position.coords.longitude

            });

          },

          (error) => {
            console.log(error);
          },

          {
            enableHighAccuracy: true
          }

        );

    }

    return () => {

      if (watchId) {

        navigator.geolocation.clearWatch(
          watchId
        );

      }

    };

  }, []);



  useEffect(() => {

    fetch(
      `http://localhost:5000/api/package/rider/${riderName}`
    )
      .then((res) => res.json())
      .then((data) => {

        setPackages(
          data.packages || []
        );

      });

  }, []);



  const deliveredStops =
    packages.filter(
      (item) =>
        item.status === "Delivered"
    ).length;



  const sortedPackages =
    [...packages]

      .filter(
        (item) =>
          item.status !== "Delivered"
      )

      .sort((a, b) => {

        const distanceA =
          getDistance(
            riderLocation,
            {
              latitude:
                Number(a.latitude),

              longitude:
                Number(a.longitude)
            }
          );

        const distanceB =
          getDistance(
            riderLocation,
            {
              latitude:
                Number(b.latitude),

              longitude:
                Number(b.longitude)
            }
          );

        return distanceA - distanceB;

      });



  const nextDelivery =
    sortedPackages.length > 0
      ? sortedPackages[0]
      : null;



  const progressWidth =
    packages.length === 0
      ? 0
      : (
        deliveredStops /
        packages.length
      ) * 100;



  return (

    <div className="App">

      <div className="topBar">

        <div className="riderInfo">

          <h1>
            Hello, {riderName}
          </h1>

          <p>
            EVORA ELECTRIC Rider
          </p>

        </div>

        <div className="statusBadge">
          ONLINE
        </div>

      </div>



      <div className="statsContainer">

        <div className="statCard">
          <h2>
            {sortedPackages.length}
          </h2>

          <p>
            Pending Stops
          </p>
        </div>


        <div className="statCard">
          <h2>
            {deliveredStops}
          </h2>

          <p>
            Delivered
          </p>
        </div>


        <div className="statCard">
          <h2>
            {routeInfo.time || 0}
          </h2>

          <p>
            ETA
          </p>
        </div>

      </div>



      <div className="heroSection">

        <h1 className="mainTitle">
          EVORA DELIVERY OS
        </h1>

      </div>



      <div className="tripButtons">

        <button
          onClick={() => {
            setTripStarted(true);
          }}

          disabled={tripStarted}
        >
          Start Trip
        </button>


        <button
          onClick={() => {
            setTripStarted(false);
          }}

          disabled={!tripStarted}
        >
          End Trip
        </button>

      </div>



      <div className="progressBar">

        <div
          className="progressFill"

          style={{
            width:
              progressWidth + "%"
          }}
        ></div>

      </div>



      {
        nextDelivery && (

          <div className="nextDelivery">

            <h2>
              NEXT DELIVERY
            </h2>

            <p>
              {nextDelivery.address}
            </p>

            <p>
              ETA:
              {" "}
              {routeInfo.time || 0}
              {" "}
              mins
            </p>

          </div>

        )
      }



      <div className="mapContainer">

        <MapContainer
          center={[
            riderLocation.latitude,
            riderLocation.longitude
          ]}

          zoom={11}

          style={{
            height: "400px",
            width: "100%"
          }}
        >

          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Routing
            sortedPackages={sortedPackages}
            riderLocation={riderLocation}
            setRouteInfo={setRouteInfo}
          />

          <FitBounds
            sortedPackages={sortedPackages}
            riderLocation={riderLocation}
          />

          <Marker
            position={[
              riderLocation.latitude,
              riderLocation.longitude
            ]}
          >

            <Popup>
              You are here
            </Popup>

          </Marker>



          {
            sortedPackages.map((item) => (

              <Marker
                key={item._id}

                position={[
                  Number(item.latitude),
                  Number(item.longitude)
                ]}
              >

                <Popup>

                  {item.address}

                </Popup>

              </Marker>

            ))
          }

        </MapContainer>

      </div>



      <div className="routeCards">

        {
          sortedPackages.map((item, index) => (

            <div
              className="card"
              key={item._id}
            >

              <h3>
                Stop {index + 1}
              </h3>

              <p>
                {item.address}
              </p>

              <p>
                Customer:
                {" "}
                {item.customerName}
              </p>

              <p>
                Phone:
                {" "}
                {item.phoneNumber}
              </p>


              <input
                type="text"
                placeholder="Enter OTP"

                value={
                  otpInputs[item._id] || ""
                }

                onChange={(e) => {

                  setOtpInputs({

                    ...otpInputs,

                    [item._id]:
                      e.target.value

                  });

                }}
              />



              <div className="buttonGroup">

                <button

                  onClick={() => {

                    window.location.href =
                      `tel:${item.phoneNumber}`;

                  }}
                >

                  Call Customer

                </button>



                <button
                  className="navigateBtn"

                  onClick={() => {

                    window.location.href =

                      `https://www.google.com/maps/dir/?api=1&destination=${item.latitude},${item.longitude}`;

                  }}
                >

                  Navigate

                </button>



                <button
                  className="deliverBtn"

                  onClick={async () => {

                    if (
                      otpInputs[item._id] !== "1234"
                    ) {

                      alert("Wrong OTP");
                      return;

                    }

                    await fetch(

                      `http://localhost:5000/api/package/deliver/${item._id}`,

                      {
                        method: "PUT"
                      }

                    );

                    setPackages(

                      packages.map((pkg) =>

                        pkg._id === item._id
                          ? {
                            ...pkg,
                            status: "Delivered"
                          }
                          : pkg

                      )

                    );

                  }}
                >

                  Delivered

                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );

}

export default App;