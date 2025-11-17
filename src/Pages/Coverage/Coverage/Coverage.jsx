import React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import 'leaflet/dist/leaflet.css'
import { useLoaderData } from "react-router";
const Coverage = () => {
    const serviceCenters=useLoaderData()
    console.log(serviceCenters);
    const position = [23.6850, 90.3563]
  return (
    <div>
      <div>
        <h1 className="text-4xl md:text-6xl font-extrabold">
          We are available in 64 districts
        </h1>
      </div>

      <div className="border w-full h-[800px] my-4">
        <MapContainer 
        center={position} 
        zoom={8} 
        scrollWheelZoom={false}
        className="h-[800px]"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {
            serviceCenters.map((center,index)=>
            <Marker key={index}
            position={[center.latitude, center.longitude]}>
            <Popup>
                A pretty CSS3 popup. <br /> Easily customizable.
            </Popup>
          </Marker>)
          }
          {/* <Marker position={position}>
            <Popup>
                A pretty CSS3 popup. <br /> Easily customizable.
            </Popup>
          </Marker> */}
        </MapContainer>
      </div>
    </div>
  );
};

export default Coverage;
