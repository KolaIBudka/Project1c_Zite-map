import React from 'react';

const MapControls = ({ 
    onGetLocation, 
    onResetView, 
    onToggleTraffic, 
    onZoomIn, 
    onZoomOut, 
    onMapTypeChange,
    onFavoriteClick,
    isTrafficVisible 
}) => {
    const favoritePlaces = [
        { name: 'Площадь Ленина', lat: 55.030199, lon: 82.920430 },
        { name: 'ЖД Вокзал', lat: 55.041523, lon: 82.934379 },
        { name: 'Академгородок', lat: 55.037957, lon: 82.898542 },
        { name: 'Зоопарк', lat: 55.059817, lon: 82.915441 }
    ];

    return (
        <div className="map-controls">
            <h3>Управление картой</h3>
            
            <div className="control-group">
                <button className="control-btn" onClick={onGetLocation}>
                    Мое местоположение
                </button>
                <button className="control-btn" onClick={onResetView}>
                    Вернуть в Новосибирск
                </button>
                <button 
                    className="control-btn" 
                    onClick={onToggleTraffic}
                    style={{ background: isTrafficVisible ? 'linear-gradient(45deg, #27ae60, #229954)' : 'linear-gradient(45deg, #e67e22, #d35400)' }}
                >
                    {isTrafficVisible ? 'Пробки: Вкл' : 'Пробки: Выкл'}
                </button>
            </div>

            <div className="control-group">
                <label>Масштаб:</label>
                <div className="zoom-controls">
                    <button className="zoom-btn" onClick={onZoomIn}>+</button>
                    <button className="zoom-btn" onClick={onZoomOut}>-</button>
                </div>
            </div>

            <div className="control-group">
                <label>Тип карты:</label>
                <select className="map-type-select" onChange={(e) => onMapTypeChange(e.target.value)}>
                    <option value="map">Схема</option>
                    <option value="satellite">Спутник</option>
                    <option value="hybrid">Гибрид</option>
                </select>
            </div>

            <div className="control-group">
                <h4>Избранные места Новосибирска:</h4>
                <div className="favorite-places">
                    {favoritePlaces.map((place, idx) => (
                        <button 
                            key={idx}
                            className="favorite-btn"
                            onClick={() => onFavoriteClick(place.lat, place.lon, place.name)}
                        >
                            {place.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MapControls;