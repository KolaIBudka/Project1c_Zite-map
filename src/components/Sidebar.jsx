import React, { useState } from 'react';

const Sidebar = ({ 
    onSearch, 
    onClear, 
    searchResults, 
    onSelectResult,
    onGetLocation,
    onResetView,
    onToggleTraffic,
    onZoomIn,
    onZoomOut,
    onMapTypeChange,
    onFavoriteClick,
    isTrafficVisible 
}) => {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const favoritePlaces = [
    { name: '🏛️ Площадь Ленина', lat: 55.030148, lon: 82.921283 },
    { name: '🚂 ЖД Вокзал', lat: 55.035730, lon: 82.896184 },
    { name: '🔬 Академгородок', lat: 54.851941, lon: 83.101889 },
    { name: '🦒 Зоопарк', lat: 55.056669, lon: 82.889060 }
    ];

    const handleSearch = () => {
        if (searchQuery.trim()) {
            onSearch(searchQuery);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleClear = () => {
        setSearchQuery('');
        onClear();
    };

    const toggleDrawer = () => {
        setIsDrawerOpen(!isDrawerOpen);
    };

    const toggleFavorites = () => {
        setIsFavoritesOpen(!isFavoritesOpen);
    };

    return (
        <>
            {/* Выдвижная панель поиска (слева сверху) */}
            <div className="search-drawer">
                <button 
                    className="search-toggle-btn" 
                    onClick={toggleDrawer}
                    data-tooltip="Поиск мест"
                >
                    🔍
                </button>
                
                <div className={`search-panel-drawer ${isDrawerOpen ? 'open' : ''}`}>
                    <div className="search-panel-content">
                        <div className="search-form">
                            <input
                                type="text"
                                className="search-input"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Введите адрес или название места..."
                            />
                            <button className="search-btn" onClick={handleSearch}>
                                Найти
                            </button>
                            <button className="clear-btn" onClick={handleClear}>
                                Очистить
                            </button>
                        </div>
                        <div className="search-results">
                            {searchResults.map((result, index) => (
                                <div 
                                    key={index} 
                                    className="result-item"
                                    onClick={() => onSelectResult(result, index)}
                                >
                                    <div className="result-name">{result.name}</div>
                                    <div className="result-address">{result.address}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Панель избранного (справа, чуть ниже) */}
            <div className="favorites-drawer">
                <div className={`favorites-panel-drawer ${isFavoritesOpen ? 'open' : ''}`}>
                    <div className="favorites-panel-content">
                        <div className="favorites-title">⭐ Избранное</div>
                        <div className="favorite-buttons">
                            {favoritePlaces.map((place, idx) => (
                                <button 
                                    key={idx}
                                    className="favorite-icon-btn"
                                    onClick={() => onFavoriteClick(place.lat, place.lon, place.name)}
                                >
                                    {place.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <button 
                    className="favorites-toggle-btn" 
                    onClick={toggleFavorites}
                    data-tooltip="Избранные места"
                >
                    ⭐
                </button>
            </div>

            {/* Кнопки управления картой (правый нижний угол) */}
            <div className="map-controls-overlay">
                <button 
                    className="control-icon-btn" 
                    onClick={onGetLocation}
                    data-tooltip="Моё местоположение"
                >
                    📍
                </button>
                <button 
                    className="control-icon-btn" 
                    onClick={onResetView}
                    data-tooltip="Вернуться в Новосибирск"
                >
                    🏠
                </button>
                <button 
                    className={`control-icon-btn ${isTrafficVisible ? 'active' : ''}`} 
                    onClick={onToggleTraffic}
                    data-tooltip={isTrafficVisible ? "Пробки включены" : "Показать пробки"}
                >
                    🚦
                </button>
            </div>
        </>
    );
};

export default Sidebar;