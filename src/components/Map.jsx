import React, { useEffect, useRef, useState, useCallback } from 'react';
import { loadRestaurantsFromServer, getFullAddress } from '../data/restaurants';

const Map = ({ onMapReady }) => {
    const mapRef = useRef(null);
    const containerRef = useRef(null);
    const [coordinates, setCoordinates] = useState('55.0084, 82.9357');
    const [zoom, setZoom] = useState(10);
    const [trafficVisible, setTrafficVisible] = useState(false);
    const [restaurants, setRestaurants] = useState([]);
    const trafficLayerRef = useRef(null);
    const searchPlacemarksRef = useRef([]);
    const restaurantPlacemarksRef = useRef([]);

    // Функция создания HTML-содержимого для балуна ресторана
    const createRestaurantBalloonContent = useCallback((restaurant) => {
        const fullAddress = getFullAddress(restaurant);
        
        return `
            <div class="custom-balloon">
                <h3>${restaurant.fullname || restaurant.name}</h3>
                <p>📍 ${fullAddress}</p>
                ${restaurant.avgPrice && restaurant.avgPrice !== 'Уточняется' ? `<p>💰 ${restaurant.avgPrice}</p>` : ''}
                ${restaurant.cuisine && restaurant.cuisine !== 'Разное' ? `<p>🍽️ ${restaurant.cuisine}</p>` : ''}
                ${restaurant.phone && restaurant.phone !== 'Телефон уточняется' ? `<p>📞 <a href="tel:${restaurant.phone}" class="phone-link">${restaurant.phone}</a></p>` : ''}
                <button class="booking-btn" onclick="window.showMenu('${restaurant.name}')">
                    📋 Показать меню
                </button>
                <button class="booking-btn" onclick="window.bookRestaurant('${restaurant.id}', 'https://t.me/MaestroOfTheRestarauniBot')">
                    📅 Забронировать в Telegram
                </button>
            </div>
        `;
    }, []);

    // Добавление меток ресторанов на карту
    const addRestaurantsToMap = useCallback((map, restaurantsData) => {
        if (!map || !restaurantsData || restaurantsData.length === 0) return;
        
        // Очищаем старые метки ресторанов
        restaurantPlacemarksRef.current.forEach(placemark => {
            map.geoObjects.remove(placemark);
        });
        restaurantPlacemarksRef.current = [];
        
        let addedCount = 0;
        restaurantsData.forEach(restaurant => {
            // Если нет координат — пропускаем
            if (!restaurant.coords || restaurant.coords.length !== 2) {
                console.warn(`Нет координат для ресторана: ${restaurant.name}`);
                return;
            }
            
            const placemark = new window.ymaps.Placemark(
                restaurant.coords,
                {
                    hintContent: restaurant.fullname || restaurant.name,
                    balloonContent: createRestaurantBalloonContent(restaurant)
                },
                {
                    preset: 'islands#redFoodIcon',
                    balloonCloseButton: true,
                    balloonPanelMaxMapArea: 0,
                    openBalloonOnClick: true
                }
            );
            
            map.geoObjects.add(placemark);
            restaurantPlacemarksRef.current.push(placemark);
            addedCount++;
        });
        
        console.log(`Добавлено ${addedCount} ресторанов на карту`);
    }, [createRestaurantBalloonContent]);

    // Загрузка ресторанов с сервера
    const loadRestaurants = useCallback(async () => {
        try {
            const data = await loadRestaurantsFromServer();
            setRestaurants(data);
            
            if (mapRef.current && data.length > 0) {
                addRestaurantsToMap(mapRef.current, data);
            }
            
            return data;
        } catch (error) {
            console.error('Ошибка загрузки ресторанов:', error);
            return [];
        }
    }, [addRestaurantsToMap]);

    // Инициализация карты
    useEffect(() => {
        if (!window.ymaps) {
            console.error('Яндекс Карты не загружены');
            return;
        }

        let isMounted = true;

        window.ymaps.ready(() => {
            if (!isMounted || mapRef.current) return;

            const map = new window.ymaps.Map(containerRef.current, {
                center: [55.0084, 82.9357],
                zoom: 10,
                controls: ['zoomControl', 'fullscreenControl', 'typeSelector', 'rulerControl']
            });

            mapRef.current = map;

            // Обновление координат при движении
            map.events.add('actionend', () => {
                const center = map.getCenter();
                setCoordinates(`${center[0].toFixed(4)}, ${center[1].toFixed(4)}`);
                setZoom(map.getZoom());
            });

            // Загружаем рестораны с сервера
            loadRestaurants().then(() => {
                if (onMapReady) {
                    onMapReady(map);
                }
            });
        });

        // Глобальные функции для вызова из HTML балунов
        window.showMenu = (restaurantName) => {
            console.log('Показать меню для:', restaurantName);
            const event = new CustomEvent('showMenu', { detail: { restaurantName } });
            window.dispatchEvent(event);
        };
        
        window.bookRestaurant = (restaurantId, tgBotUrl) => {
            window.open(tgBotUrl, '_blank');
            localStorage.setItem('selectedRestaurant', restaurantId);
        };

        return () => {
            isMounted = false;
            if (mapRef.current) {
                mapRef.current.destroy();
                mapRef.current = null;
            }
            delete window.showMenu;
            delete window.bookRestaurant;
        };
    }, [loadRestaurants, onMapReady]);

    // Обновляем метки при изменении данных ресторанов
    useEffect(() => {
        if (mapRef.current && restaurants.length > 0) {
            addRestaurantsToMap(mapRef.current, restaurants);
        }
    }, [restaurants, addRestaurantsToMap]);

    // Очистка меток поиска
    const clearSearchPlacemarks = useCallback(() => {
        searchPlacemarksRef.current.forEach(placemark => {
            if (mapRef.current) {
                mapRef.current.geoObjects.remove(placemark);
            }
        });
        searchPlacemarksRef.current = [];
    }, []);

    // Поиск и добавление меток
    const searchAndAddPlacemarks = useCallback(async (query) => {
        if (!mapRef.current) return [];

        try {
            const result = await window.ymaps.geocode(query);
            const geoObjects = result.geoObjects;
            
            if (geoObjects.getLength() === 0) {
                return [];
            }

            const results = [];
            clearSearchPlacemarks();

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

                mapRef.current.geoObjects.add(placemark);
                searchPlacemarksRef.current.push(placemark);
                results.push({ name, address, coords });
            });

            // Фокусируемся на результатах
            if (geoObjects.getLength() > 0) {
                mapRef.current.setBounds(geoObjects.getBounds(), {
                    checkZoomRange: true
                });
            }

            return results;
        } catch (error) {
            console.error('Ошибка поиска:', error);
            return [];
        }
    }, [clearSearchPlacemarks]);

    // Действия с картой
    const getCurrentLocation = useCallback(() => {
        if (!navigator.geolocation) {
            alert('Геолокация не поддерживается');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                goToLocation(lat, lon, 16);
                
                const placemark = new window.ymaps.Placemark([lat, lon], {
                    hintContent: 'Вы здесь',
                    balloonContent: 'Ваше текущее местоположение'
                }, {
                    preset: 'islands#greenDotIcon'
                });
                
                if (mapRef.current) {
                    mapRef.current.geoObjects.add(placemark);
                    searchPlacemarksRef.current.push(placemark);
                }
            },
            (error) => {
                alert('Не удалось получить местоположение: ' + error.message);
            }
        );
    }, []);

    const resetView = useCallback(() => {
        if (mapRef.current) {
            mapRef.current.setCenter([55.0084, 82.9357], 10, { duration: 800 });
            clearSearchPlacemarks();
        }
    }, [clearSearchPlacemarks]);

    const toggleTraffic = useCallback(() => {
        if (!mapRef.current) return;

        if (!trafficLayerRef.current) {
            trafficLayerRef.current = new window.ymaps.TrafficLayer({
                providerKey: 'traffic#actual'
            });
        }

        if (trafficVisible) {
            mapRef.current.layers.remove(trafficLayerRef.current);
        } else {
            mapRef.current.layers.add(trafficLayerRef.current);
        }
        setTrafficVisible(!trafficVisible);
    }, [trafficVisible]);

    const zoomIn = useCallback(() => {
        if (mapRef.current) {
            mapRef.current.setZoom(mapRef.current.getZoom() + 1, { duration: 300 });
        }
    }, []);

    const zoomOut = useCallback(() => {
        if (mapRef.current) {
            mapRef.current.setZoom(mapRef.current.getZoom() - 1, { duration: 300 });
        }
    }, []);

    const changeMapType = useCallback((type) => {
        if (mapRef.current) {
            mapRef.current.setType('yandex#' + type);
        }
    }, []);

    const goToLocation = useCallback((lat, lon, zoomLevel = 16) => {
        if (mapRef.current) {
            mapRef.current.setCenter([lat, lon], zoomLevel, { duration: 1000 });
        }
    }, []);

    return (
        <div className="map-wrapper">
            <div ref={containerRef} className="map-container" id="map-container"></div>
            <div className="map-coordinates">
                Координаты: {coordinates} | Масштаб: {Math.round(zoom)}
            </div>
        </div>
    );
};

export default Map;