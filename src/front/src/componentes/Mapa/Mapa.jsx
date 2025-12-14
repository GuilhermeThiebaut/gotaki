import React, { useState } from 'react';
import Map, { Marker, NavigationControl, GeolocateControl, Popup } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
// Importando FaTint (Gota) e removendo FaMapMarkerAlt se não for usar
import { FaTint } from 'react-icons/fa';

// Pega o token do arquivo .env ou Secrets
const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

const Mapa = ({ fontes = [], aoClicarNoMapa, modoCadastro = false }) => {
    const [viewState, setViewState] = useState({
        latitude: -19.9320, // Centralizado na Praça da Liberdade (BH)
        longitude: -43.9380,
        zoom: 13
    });

    // Estado para controlar qual fonte foi clicada (para abrir o Popup)
    const [popupInfo, setPopupInfo] = useState(null);

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Map
                {...viewState}
                onMove={evt => setViewState(evt.viewState)}
                style={{ width: '100%', height: '100%' }}
                mapStyle="mapbox://styles/mapbox/streets-v12"
                mapboxAccessToken={TOKEN}
                onClick={(evento) => {
                    setPopupInfo(null);
                    if (modoCadastro && aoClicarNoMapa) {
                        const { lat, lng } = evento.lngLat;
                        aoClicarNoMapa(lat, lng);
                    }
                }}
            >
                <GeolocateControl position="top-left" trackUserLocation={true} />
                <NavigationControl position="top-left" />

                {/* --- RENDERIZA OS PINS (MARCADORES) --- */}
                {fontes.map((fonte) => (
                    <Marker
                        key={fonte.id}
                        latitude={fonte.latitude}
                        longitude={fonte.longitude}
                        anchor="bottom" // O ponto de ancoragem continua sendo a base
                        onClick={(e) => {
                            e.originalEvent.stopPropagation();
                            setPopupInfo(fonte);
                        }}
                    >
                        {/* ÍCONE PERSONALIZADO: GOTA INVERTIDA */}
                        <div
                            style={{
                                cursor: 'pointer',
                                transform: 'rotate(180deg) scale(1.3)', // Gira 180º e aumenta um pouco
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            <FaTint
                                size={30}
                                color={fonte.status === 'Manutenção' ? '#FF8C00' : '#007bff'}
                                // Sombra invertida para parecer natural mesmo de cabeça para baixo
                                style={{ filter: 'drop-shadow(0 -2px 2px rgba(0,0,0,0.3))' }}
                            />
                        </div>
                    </Marker>
                ))}

                {/* --- POPUP DE INFORMAÇÕES --- */}
                {popupInfo && (
                    <Popup
                        anchor="top"
                        latitude={popupInfo.latitude}
                        longitude={popupInfo.longitude}
                        onClose={() => setPopupInfo(null)}
                        closeOnClick={false}
                        maxWidth="200px"
                        offset={15} // Dá um espacinho para não ficar em cima da gota
                    >
                        <div style={{ padding: '5px' }}>
                            <h4 style={{ margin: '0 0 5px 0', color: '#002244' }}>{popupInfo.nome}</h4>
                            <p style={{ margin: 0, fontSize: '12px' }}><strong>Status:</strong> {popupInfo.status}</p>
                            <p style={{ margin: 0, fontSize: '12px' }}><strong>Tipo:</strong> {popupInfo.tipo}</p>
                            <p style={{ margin: '5px 0 0 0', fontSize: '11px', color: '#666' }}>
                                {popupInfo.descricao}
                            </p>
                        </div>
                    </Popup>
                )}

            </Map>
        </div>
    );
};

export default Mapa;