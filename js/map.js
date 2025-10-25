// Инициализация карты
document.addEventListener('DOMContentLoaded', function() {
    // Ждем загрузку API Яндекс Карт
    ymaps.ready(init);
});

function init() {
    // Создаем карту с центром в Москве
    const myMap = new ymaps.Map('map', {
        center: [55.76, 37.64], // Москва
        zoom: 10,
        controls: ['zoomControl', 'fullscreenControl'] // Базовые элементы управления
    }, {
        searchControlProvider: 'yandex#search'
    });

    // Добавляем маркер
    const myPlacemark = new ymaps.Placemark([55.76, 37.64], {
        hintContent: 'Центр Москвы',
        balloonContent: 'Это начальная точка на карте'
    }, {
        preset: 'islands#redDotIcon'
    });

    myMap.geoObjects.add(myPlacemark);

    // Обработчик изменения размера карты при ресайзе окна
    window.addEventListener('resize', function() {
        myMap.container.fitToViewport();
    });

    // Логируем успешную инициализацию
    console.log('Яндекс Карта успешно инициализирована');
    
    // Сохраняем ссылку на карту в глобальной области видимости для дальнейшего использования
    window.myMap = myMap;
}

// Функция для изменения центра карты (для будущего использования)
function setMapCenter(latitude, longitude) {
    if (window.myMap) {
        window.myMap.setCenter([latitude, longitude]);
    }
}

// Функция для изменения зума (для будущего использования)
function setMapZoom(zoom) {
    if (window.myMap) {
        window.myMap.setZoom(zoom);
    }
}