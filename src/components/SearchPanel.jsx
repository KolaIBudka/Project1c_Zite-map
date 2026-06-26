import React, { useState } from 'react';

const SearchPanel = ({ onSearch, onClear, results, onSelectResult }) => {
    const [query, setQuery] = useState('');

    const handleSearch = () => {
        if (query.trim()) {
            onSearch(query);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleClear = () => {
        setQuery('');
        onClear();
    };

    return (
        <div className="search-panel">
            <div className="search-form">
                <input
                    type="text"
                    className="search-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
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
                {results.map((result, index) => (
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
    );
};

export default SearchPanel;