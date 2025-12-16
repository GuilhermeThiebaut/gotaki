import React, { useState, useEffect } from 'react';
import Map, { Marker, NavigationControl, GeolocateControl, Popup } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { FaTint } from 'react-icons/fa';
import { fonteService } from '../../services/api';

const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

const Mapa = (props) => {
    // --- DEBUG: Ver o que o Mapa está recebendo ---
    useEffect(() => {
        console.log("--- MAPA INICIADO ---");
        console.log("Tem função de detalhes?", props.aoClicarDetalhes ? "SIM" : "NÃO");
        console.log("Props completas:", props);
    }, []);
    // ----------------------------------------------

    const { fontes = [], aoClicarNoMapa, modoCadastro = false, aoClicarDetalhes } = props;

    const [viewState, setViewState] = useState({
        latitude: -19.9320,
        longitude: -43.9380,
        zoom: 13
    });

    const [popupInfo, setPopupInfo] = useState(null);
    const [fontesDaApi, setFontesDaApi] = useState([]);

    useEffect(() => {
        const carregarFontes = async () => {
            try {
                const dados = await fonteService.listarAprovadas();
                setFontesDaApi(dados);
            } catch (error) {
                console.error("Erro API Mapa:", error);
            }
        };
        carregarFontes();
    }, []);

    const listaFinalFontes = [...fontes, ...fontesDaApi];

    // Função de clique segura
    const handleVerDetalhes = (e, fonte) => {
        e.stopPropagation(); // Para não clicar no mapa atrás

        console.log("Botão Ver Detalhes clicado para:", fonte.nome);

        if (typeof aoClicarDetalhes === 'function') {
            aoClicarDetalhes(fonte);
        } else {
            console.warn("⚠️ AVISO: A função 'aoClicarDetalhes' não foi passada para este Mapa.");
            console.warn("Verifique se quem chamou o <Mapa /> passou a prop corretamente.");
            alert("Detalhes indisponíveis nesta tela (Função ausente).");
        }
    };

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
                        aoClicarNoMapa(evento.lngLat.lat, evento.lngLat.lng);
                    }
                }}
            >
                <GeolocateControl position="top-left" trackUserLocation={true} />
                <NavigationControl position="top-left" />

                {listaFinalFontes.map((fonte) => {
                    const lat = fonte.latitude || fonte.Latitude;
                    const lng = fonte.longitude || fonte.Longitude;
                    const id = fonte.id || fonte.ID;

                    if (!lat || !lng) return null;

                    return (
                        <Marker
                            key={id}
                            latitude={lat}
                            longitude={lng}
                            anchor="bottom"
                            onClick={(e) => {
                                e.originalEvent.stopPropagation();
                                setPopupInfo(fonte);
                            }}
                        >
                            <div style={{ cursor: 'pointer', transform: 'rotate(180deg) scale(1.3)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <FaTint
                                    size={30}
                                    color={fonte.status === 'Manutenção' ? '#FF8C00' : '#007bff'}
                                    style={{ filter: 'drop-shadow(0 -2px 2px rgba(0,0,0,0.3))' }}
                                />
                            </div>
                        </Marker>
                    );
                })}

                {popupInfo && (
                    <Popup
                        anchor="top"
                        latitude={popupInfo.latitude || popupInfo.Latitude}
                        longitude={popupInfo.longitude || popupInfo.Longitude}
                        onClose={() => setPopupInfo(null)}
                        closeOnClick={false}
                        maxWidth="220px"
                        offset={15}
                    >
                        <div style={{ padding: '5px', textAlign: 'center' }}>
                            <h4 style={{ margin: '0 0 5px 0', color: '#002244' }}>
                                {popupInfo.nome || popupInfo.Nome}
                            </h4>

                            {/* BOTÃO SEGURO */}
                            <button
                                onClick={(e) => handleVerDetalhes(e, popupInfo)}
                                style={{
                                    backgroundColor: '#007bff', color: 'white', border: 'none',
                                    borderRadius: '15px', padding: '8px 15px', fontSize: '0.85rem',
                                    cursor: 'pointer', width: '100%', marginTop: '5px', fontWeight: 'bold'
                                }}
                            >
                                Ver Detalhes
                            </button>
                        </div>
                    </Popup>
                )}
            </Map>
        </div>
    );
};

export default Mapa;