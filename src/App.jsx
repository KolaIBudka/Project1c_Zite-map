import React, { useState, useCallback, useRef, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Map from './components/Map';
import MenuModal from './components/MenuModal';

function App() {
    const [searchResults, setSearchResults] = useState([]);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);
    const [showMenu, setShowMenu] = useState(false);
    const mapControllerRef = useRef(null);

    // Слушаем событие показа меню из Map.jsx
    useEffect(() => {
        const handleShowMenu = (event) => {
            const { restaurantName } = event.detail;
            console.log('Показать меню для:', restaurantName);
            setSelectedRestaurant(restaurantName);
            setShowMenu(true);
        };

        window.addEventListener('showMenu', handleShowMenu);

        return () => {
            window.removeEventListener('showMenu', handleShowMenu);
        };
    }, []);

    // Регистрируем глобальные функции для вызова из балунов Яндекс.Карт
    useEffect(() => {
        window.bookRestaurant = (restaurantId, tgBotUrl) => {
            window.open(tgBotUrl, '_blank');
            localStorage.setItem('selectedRestaurant', restaurantId);
        };

        return () => {
            delete window.bookRestaurant;
        };
    }, []);

    const handleSearch = useCallback(async (query) => {
        if (mapControllerRef.current && mapControllerRef.current.searchAndAddPlacemarks) {
            const results = await mapControllerRef.current.searchAndAddPlacemarks(query);
            setSearchResults(results);
        }
    }, []);

    const handleClearSearch = useCallback(() => {
        setSearchResults([]);
        if (mapControllerRef.current && mapControllerRef.current.clearSearchPlacemarks) {
            mapControllerRef.current.clearSearchPlacemarks();
        }
    }, []);

    const handleSelectResult = useCallback((result, index) => {
        if (mapControllerRef.current && mapControllerRef.current.goToLocation) {
            mapControllerRef.current.goToLocation(result.coords[0], result.coords[1], 16);
        }
    }, []);

    const handleMapReady = useCallback((map) => {
        mapControllerRef.current = {
            goToLocation: (lat, lon, zoom) => {
                map.setCenter([lat, lon], zoom, { duration: 1000 });
            },
            searchAndAddPlacemarks: async (query) => {
                try {
                    const result = await window.ymaps.geocode(query);
                    const geoObjects = result.geoObjects;
                    
                    if (geoObjects.getLength() === 0) return [];
                    
                    const results = [];
                    
                    geoObjects.each((geoObject) => {
                        const coords = geoObject.geometry.getCoordinates();
                        const name = geoObject.properties.get('name');
                        const address = geoObject.properties.get('description');
                        
                        const placemark = new window.ymaps.Placemark(coords, {
                            hintContent: name,
                            balloonContent: address || name
                        }, {
                            preset: 'islands#blueIcon'
                        });
                        
                        map.geoObjects.add(placemark);
                        results.push({ name, address, coords });
                    });
                    
                    if (geoObjects.getLength() > 0) {
                        map.setBounds(geoObjects.getBounds(), { checkZoomRange: true });
                    }
                    
                    return results;
                } catch (error) {
                    console.error('Ошибка поиска:', error);
                    return [];
                }
            },
            clearSearchPlacemarks: () => {
                console.log('Очистка меток поиска');
            },
            getCurrentLocation: () => {
                if (!navigator.geolocation) {
                    alert('Геолокация не поддерживается');
                    return;
                }
                
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const lat = position.coords.latitude;
                        const lon = position.coords.longitude;
                        map.setCenter([lat, lon], 16, { duration: 1000 });
                        
                        const placemark = new window.ymaps.Placemark([lat, lon], {
                            hintContent: 'Вы здесь',
                            balloonContent: 'Ваше текущее местоположение'
                        }, {
                            preset: 'islands#greenDotIcon'
                        });
                        
                        map.geoObjects.add(placemark);
                    },
                    (error) => {
                        alert('Не удалось получить местоположение: ' + error.message);
                    }
                );
            },
            resetView: () => {
                map.setCenter([55.0084, 82.9357], 10, { duration: 800 });
            },
            toggleTraffic: () => {
                console.log('Переключение пробок');
            },
            zoomIn: () => {
                map.setZoom(map.getZoom() + 1, { duration: 300 });
            },
            zoomOut: () => {
                map.setZoom(map.getZoom() - 1, { duration: 300 });
            },
            changeMapType: (type) => {
                map.setType('yandex#' + type);
            }
        };
    }, []);

    const handleGetLocation = useCallback(() => {
        if (mapControllerRef.current && mapControllerRef.current.getCurrentLocation) {
            mapControllerRef.current.getCurrentLocation();
        }
    }, []);

    const handleResetView = useCallback(() => {
        if (mapControllerRef.current && mapControllerRef.current.resetView) {
            mapControllerRef.current.resetView();
        }
    }, []);

    const handleToggleTraffic = useCallback(() => {
        if (mapControllerRef.current && mapControllerRef.current.toggleTraffic) {
            mapControllerRef.current.toggleTraffic();
        }
    }, []);

    const handleZoomIn = useCallback(() => {
        if (mapControllerRef.current && mapControllerRef.current.zoomIn) {
            mapControllerRef.current.zoomIn();
        }
    }, []);

    const handleZoomOut = useCallback(() => {
        if (mapControllerRef.current && mapControllerRef.current.zoomOut) {
            mapControllerRef.current.zoomOut();
        }
    }, []);

    const handleMapTypeChange = useCallback((type) => {
        if (mapControllerRef.current && mapControllerRef.current.changeMapType) {
            mapControllerRef.current.changeMapType(type);
        }
    }, []);

    const handleFavoriteClick = useCallback((lat, lon, name) => {
        if (mapControllerRef.current && mapControllerRef.current.goToLocation) {
            mapControllerRef.current.goToLocation(lat, lon, 16);
        }
    }, []);

    return (
        <div className="app">
            <Header />
            
            <main className="main-content">
                <Sidebar
                    onSearch={handleSearch}
                    onClear={handleClearSearch}
                    searchResults={searchResults}
                    onSelectResult={handleSelectResult}
                    onGetLocation={handleGetLocation}
                    onResetView={handleResetView}
                    onToggleTraffic={handleToggleTraffic}
                    onZoomIn={handleZoomIn}
                    onZoomOut={handleZoomOut}
                    onMapTypeChange={handleMapTypeChange}
                    onFavoriteClick={handleFavoriteClick}
                />
                
                <Map onMapReady={handleMapReady} />
            </main>
            
            {showMenu && selectedRestaurant && (
                <MenuModal 
                    restaurantName={selectedRestaurant} 
                    onClose={() => setShowMenu(false)} 
                />
            )}
            
            <footer className="footer">
                <p>© 2024 Яндекс Карты с расширенным функционалом | Новосибирск</p>
            </footer>
        </div>
    );
}

export default App;