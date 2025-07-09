import React, { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
const Map = () => {
    
    const position = [23.762586331126766, 90.3785264304891]
    return (
        <MapContainer center={position} zoom={13} style={{ height: '400px', width: '100%' }}>
            <TileLayer
                url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                attribution='© My Custom Map Viewer by GPT'
            >
            </TileLayer>
            <Marker position={position}>
                <Popup>
                    Dream Home
                </Popup>
            </Marker>

        </MapContainer>
    );
};

export default Map;