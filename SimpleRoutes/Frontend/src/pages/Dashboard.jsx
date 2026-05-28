import { useEffect, useState, useCallback, memo } from "react";
import axios from "axios";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const Dashboard = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPackages = useCallback(async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/packages"
      );

      setPackages(data);
    } catch (error) {
      console.error("Error fetching packages:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  return (
    <main className="min-h-screen bg-black text-white p-5">
      <section className="max-w-md mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mt-5">
          <div>
            <h1 className="text-3xl font-bold">
              Simple Routes
            </h1>

            <p className="text-zinc-500">
              by Evora Electric
            </p>
          </div>

          <div className="rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-400">
            GPS Active
          </div>
        </header>

        {/* Stats Card */}
        <article className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
          <p className="text-zinc-400">
            Good Morning 👋
          </p>

          <h2 className="mt-4 text-5xl font-bold leading-tight">
            You have{" "}
            <span className="text-orange-500">
              12
            </span>{" "}
            stops today
          </h2>

          <div className="mt-8 h-3 w-full overflow-hidden rounded-full bg-zinc-800">
            <div className="h-full w-[40%] bg-orange-500" />
          </div>

          <p className="mt-4 text-zinc-500">
            5 / 12 Delivered
          </p>
        </article>

        {/* Map Section */}
        <section className="mt-6 rounded-3xl bg-zinc-900 p-5">
          <h2 className="mb-4 text-xl font-bold">
            Live Route Map
          </h2>

          <MapContainer
            center={[19.076, 72.8777]}
            zoom={13}
            className="h-[300px] rounded-3xl"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {packages.map(
              ({
                _id,
                latitude,
                longitude,
                customer,
              }) => (
                <Marker
                  key={_id}
                  position={[latitude, longitude]}
                >
                  <Popup>{customer}</Popup>
                </Marker>
              )
            )}
          </MapContainer>
        </section>

        {/* Delivery Cards */}
        <section className="mt-6 space-y-4">
          {loading ? (
            <div className="rounded-3xl bg-zinc-900 p-5 text-center">
              Loading...
            </div>
          ) : (
            packages.map(
              ({
                _id,
                customer,
                address,
              }) => (
                <article
                  key={_id}
                  className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5"
                >
                  <h2 className="text-2xl font-bold">
                    {customer}
                  </h2>

                  <p className="mt-2 text-zinc-500">
                    {address}
                  </p>

                  <div className="mt-5 flex gap-3">
                    <button className="rounded-2xl bg-orange-500 px-5 py-3 font-bold transition hover:opacity-90">
                      Navigate
                    </button>

                    <button className="rounded-2xl bg-green-500 px-5 py-3 font-bold transition hover:opacity-90">
                      Delivered
                    </button>
                  </div>
                </article>
              )
            )
          )}
        </section>
      </section>
    </main>
  );
};

export default memo(Dashboard);