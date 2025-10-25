// Глобальные переменные
let myMap;
let searchControl;
let currentPlacemarks = [];

// Инициализация карты
document.addEventListener('DOMContentLoaded', function() {
    ymaps.ready(init);
    initSearchHandlers();
});

function init() {
    // Создаем карту с центром в Москве
    myMap = new ymaps.Map('map', {
        center: [55.76, 37.64],
        zoom: 10,
        controls: ['zoomControl', 'fullscreenControl', 'typeSelector']
    });

    // Добавляем поисковый контроль
    searchControl = new ymaps.control.SearchControl({
        options: {
            provider: 'yandex#search',
            noPlacemark: true // Не добавлять автоматически метки
        }
    });

    myMap.controls.add(searchControl);

    // Обработчик результатов поиска
    searchControl.events.add('resultselect', function(e) {
        const results = searchControl.getResultsArray();
        const selectedResult = results[e.get('index')];
        showSearchResults([selectedResult]);
    });

    // Обработчик изменения размера карты
    window.addEventListener('resize', function() {
        myMap.container.fitToViewport();
    });

    console.log('Яндекс Карта с поиском успешно инициализирована');
    window.myMap = myMap;
}

// Инициализация обработчиков для поиска
function initSearchHandlers() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const clearBtn = document.getElementById('clear-btn');

    // Поиск по кнопке
    searchBtn.addEventListener('click', performSearch);

    // Поиск по Enter
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Очистка результатов
    clearBtn.addEventListener('click', clearSearch);
}

// Выполнение поиска
function performSearch() {
    const query = document.getElementById('search-input').value.trim();
    
    if (!query) {
        alert('Введите поисковый запрос');
        return;
    }

    // Используем геокодер для поиска
    ymaps.geocode(query).then(function(res) {
        const results = res.geoObjects;
        
        if (results.getLength() === 0) {
            showNoResults();
            return;
        }

        showSearchResults(results);
        focusOnResults(results);
        
    }).catch(function(error) {
        console.error('Ошибка поиска:', error);
        alert('Произошла ошибка при поиске');
    });
}

// Отображение результатов поиска
function showSearchResults(results) {
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = '';

    // Очищаем предыдущие метки
    clearPlacemarks();

    const fragment = document.createDocumentFragment();

    results.each(function(result, index) {
        const properties = result.properties;
        const item = document.createElement('div');
        item.className = 'result-item';
        item.innerHTML = `
            <div class="result-name">${properties.get('name') || 'Неизвестное место'}</div>
            <div class="result-address">${properties.get('description') || 'Адрес не указан'}</div>
        `;

        // Обработчик клика на результат
        item.addEventListener('click', function() {
            focusOnResult(result, index);
        });

        fragment.appendChild(item);
        
        // Добавляем метку на карту
        addPlacemark(result);
    });

    resultsContainer.appendChild(fragment);
}

// Добавление метки на карту
function addPlacemark(geoObject) {
    const coordinates = geoObject.geometry.getCoordinates();
    const properties = geoObject.properties;
    
    const placemark = new ymaps.Placemark(coordinates, {
        hintContent: properties.get('name'),
        balloonContent: properties.get('description') || properties.get('name')
    }, {
        preset: 'islands#blueIcon'
    });

    myMap.geoObjects.add(placemark);
    currentPlacemarks.push(placemark);
}

// Фокусировка на всех результатах
function focusOnResults(results) {
    if (results.getLength() > 0) {
        myMap.setBounds(results.getBounds(), {
            checkZoomRange: true
        });
    }
}

// Фокусировка на конкретном результате
function focusOnResult(result, index) {
    const coordinates = result.geometry.getCoordinates();
    
    myMap.setCenter(coordinates, 15, {
        duration: 500
    });

    // Открываем балун у соответствующей метки
    if (currentPlacemarks[index]) {
        currentPlacemarks[index].balloon.open();
    }
}

// Показать сообщение об отсутствии результатов
function showNoResults() {
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = '<div class="no-results">Ничего не найдено</div>';
    clearPlacemarks();
}

// Очистка поиска
function clearSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
    clearPlacemarks();
    myMap.setCenter([55.76, 37.64], 10);
}

// Очистка меток
function clearPlacemarks() {
    currentPlacemarks.forEach(placemark => {
        myMap.geoObjects.remove(placemark);
    });
    currentPlacemarks = [];
}

// Функции для внешнего использования
function searchAddress(address) {
    document.getElementById('search-input').value = address;
    performSearch();
}

function setMapCenter(latitude, longitude) {
    if (myMap) {
        myMap.setCenter([latitude, longitude]);
    }
}

function setMapZoom(zoom) {
    if (myMap) {
        myMap.setZoom(zoom);
    }
}