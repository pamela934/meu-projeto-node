import { useState, useEffect } from 'react'
import { APIProvider, Map, Marker, InfoWindow } from '@vis.gl/react-google-maps'
import './App.css'

function App() {
  const [hospitais, setHospitais] = useState([])
  const [userLocation, setUserLocation] = useState(null)
  const [selectedHospital, setSelectedHospital] = useState(null)
  const [loading, setLoading] = useState(true)

  // Obter localização do usuário
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
          buscarHospitaisProximos(position.coords.latitude, position.coords.longitude)
        },
        (error) => {
          console.error('Erro ao obter localização:', error)
          // Localização padrão (Manaus, AM)
          setUserLocation({ lat: -3.119028, lng: -60.021731 })
          buscarHospitaisProximos(-3.119028, -60.021731)
        }
      )
    }
  }, [])

  // Buscar hospitais da API
  const buscarHospitaisProximos = async (lat, lng) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/hospitais?lat=${lat}&lng=${lng}`)
      const data = await response.json()
      setHospitais(data)
    } catch (error) {
      console.error('Erro ao buscar hospitais:', error)
      // Dados de exemplo caso a API não esteja disponível
      setHospitais([
        {
          id: 1,
          nome: 'Hospital Delphina Aziz',
          endereco: 'Av. Torquato Tapajós, 4565',
          lat: -3.089036,
          lng: -60.011817,
          distancia: '2.5 km',
          especialidades: ['Emergência', 'UTI', 'Pronto Socorro']
        },
        {
          id: 2,
          nome: 'Hospital 28 de Agosto',
          endereco: 'Av. Mário Ypiranga, 1581',
          lat: -3.092502,
          lng: -60.023157,
          distancia: '3.2 km',
          especialidades: ['Clínico Geral', 'Pediatria', 'Cardiologia']
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading || !userLocation) {
    return (
      <div className="loading">
        <h2>🏥 Carregando hospitais próximos...</h2>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🏥 Hospitais Próximos</h1>
        <p>Encontre hospitais perto de você</p>
      </header>

      <div className="container">
        <aside className="sidebar">
          <h2>Hospitais Encontrados ({hospitais.length})</h2>
          <div className="hospital-list">
            {hospitais.map((hospital) => (
              <div
                key={hospital.id}
                className="hospital-card"
                onClick={() => setSelectedHospital(hospital)}
              >
                <h3>{hospital.nome}</h3>
                <p>📍 {hospital.endereco}</p>
                <p>📏 {hospital.distancia}</p>
                <div className="especialidades">
                  {hospital.especialidades.map((esp, idx) => (
                    <span key={idx} className="tag">{esp}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <main className="map-container">
          <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
            <Map
              defaultCenter={userLocation}
              defaultZoom={13}
              gestureHandling="greedy"
              disableDefaultUI={false}
            >
              {/* Marcador do usuário */}
              <Marker
                position={userLocation}
                icon={{
                  url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png'
                }}
              />

              {/* Marcadores dos hospitais */}
              {hospitais.map((hospital) => (
                <Marker
                  key={hospital.id}
                  position={{ lat: hospital.lat, lng: hospital.lng }}
                  onClick={() => setSelectedHospital(hospital)}
                  icon={{
                    url: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png'
                  }}
                />
              ))}

              {/* Info Window do hospital selecionado */}
              {selectedHospital && (
                <InfoWindow
                  position={{ lat: selectedHospital.lat, lng: selectedHospital.lng }}
                  onCloseClick={() => setSelectedHospital(null)}
                >
                  <div style={{ padding: '10px', maxWidth: '250px' }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{selectedHospital.nome}</h3>
                    <p style={{ margin: '5px 0' }}>📍 {selectedHospital.endereco}</p>
                    <p style={{ margin: '5px 0' }}>📏 {selectedHospital.distancia}</p>
                    <button 
                      style={{
                        marginTop: '10px',
                        padding: '8px 16px',
                        background: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                      onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${selectedHospital.lat},${selectedHospital.lng}`, '_blank')}
                    >
                      🗺️ Ver Rotas
                    </button>
                  </div>
                </InfoWindow>
              )}
            </Map>
          </APIProvider>
        </main>
      </div>
    </div>
  )
}

export default App