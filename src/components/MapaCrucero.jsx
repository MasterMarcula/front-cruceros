
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from 'react-leaflet';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Puertos de nuestra ruta

const puertos = [
  {
    id: 1,
    nombre: 'Valencia',
    pais: 'España',
    coordenadas: [39.448, -0.323],
    duracion: 8
  },
  {
    id: 2,
    nombre: 'Barcelona',
    pais: 'España',
    coordenadas: [41.351, 2.175],
    duracion: 10
  },
  {
    id: 3,
    nombre: 'Civitavecchia',
    pais: 'Italia',
    coordenadas: [42.095, 11.789],
    duracion: 9
  },
  {
    id: 4,
    nombre: 'San Juan',
    pais: 'Puerto Rico',
    coordenadas: [18.463, -66.113],
    duracion: 7
  }
];

// Crear un marcador personalizado

function crearIcono(numero) {
  return L.divIcon({
    className: 'marcador-crucero',
    html: `<div class="marcador-numero">${numero}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20]
  });
}

// Obtener las coordenadas del itinerario

const ruta = puertos.map(
  (puerto) => puerto.coordenadas
);

export default function MapaCrucero() {

  return (
    <div className="mapa-contenedor">

      <MapContainer
        bounds={ruta}
        boundsOptions={{ padding: [35, 35] }}
        scrollWheelZoom={false}
        className="mapa-crucero"
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Línea del itinerario */}

        <Polyline
          positions={ruta}
          pathOptions={{
            color: '#16a6a1',
            weight: 3,
            opacity: 0.9,
            dashArray: '8, 8'
          }}
        />

        {/* Marcadores de los puertos */}

        {puertos.map((puerto, indice) => (

          <Marker
            key={puerto.id}
            position={puerto.coordenadas}
            icon={crearIcono(indice + 1)}
          >

            <Popup>

              <div className="mapa-popup">

                <span>
                  ESCALA {indice + 1}
                </span>

                <h3>{puerto.nombre}</h3>

                <p>{puerto.pais}</p>

                <p>
                  Duración: {puerto.duracion} horas
                </p>

                <a href={`/destinos/${puerto.id}`}>
                  Ver destino
                </a>

              </div>

            </Popup>

          </Marker>

        ))}

      </MapContainer>

      <div className="mapa-leyenda">

        {puertos.map((puerto, indice) => (

          <a
            key={puerto.id}
            href={`/destinos/${puerto.id}`}
            className="mapa-leyenda-item"
          >
            <span>{indice + 1}</span>

            <div>
              <strong>{puerto.nombre}</strong>
              <small>{puerto.pais}</small>
            </div>

          </a>

        ))}

      </div>

      <p className="mapa-nota">
        El recorrido mostrado es ilustrativo y no
        representa una ruta real de navegación marítima.
      </p>

    </div>
  );
}
