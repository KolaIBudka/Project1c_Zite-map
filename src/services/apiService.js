// Базовый URL API (через локальный прокси-сервер)
const BASE_URL = 'http://localhost:3001/api';

console.log(`🔐 Прокси-сервер: ${BASE_URL}`);

// Получение списка ресторанов
export const getRestaurants = async () => {
    try {
        const url = `${BASE_URL}/restaurants/restaurants`;
        console.log('📡 Запрос ресторанов через прокси-сервер:', url);
        
        const response = await fetch(url);
        
        console.log('📊 Статус ответа ресторанов:', response.status);
        
        if (!response.ok) {
            throw new Error(`❌ Ошибка загрузки ресторанов: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('✅ Загружены рестораны:', data);
        
        return data.map(item => ({
            id: item.id,
            name: item.name,
            fullname: item.fullName || item.name,
            street: item.street || 'Адрес уточняется',
            houseNumber: item.houseNumber || '',
            floor: item.floor || 0,
            coords: (item.latitude && item.longitude && item.latitude !== 0 && item.longitude !== 0) 
                ? [item.latitude, item.longitude] 
                : null,
            tgBot: "https://t.me/MaestroOfTheRestarauniBot",
            cuisine: item.cuisine || 'Разное',
            avgPrice: 'Уточняется',
            phone: item.phone || 'Телефон уточняется',
            city: item.city || '',
            region: item.region || '',
            inn: item.inn || 0
        }));
    } catch (error) {
        console.error('❌ Ошибка получения ресторанов:', error);
        return [];
    }
};

// Получение меню ресторана
export const getMenu = async (restaurantName) => {
    try {
        const url = `${BASE_URL}/restaurants/menu?restaurant=${encodeURIComponent(restaurantName)}`;
        console.log('📡 Запрос меню через прокси-сервер:', url);
        
        const response = await fetch(url);
        
        console.log('📊 Статус ответа меню:', response.status);
        
        if (!response.ok) {
            throw new Error(`❌ Ошибка загрузки меню: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`✅ Меню для "${restaurantName}" получено:`, data);
        return data;
    } catch (error) {
        console.error('❌ Ошибка получения меню:', error);
        return null;
    }
};

// Получение всех меню
export const getAllMenus = async () => {
    try {
        const url = `${BASE_URL}/restaurants/menu`;
        console.log('📡 Запрос всех меню через прокси-сервер:', url);
        
        const response = await fetch(url);
        
        console.log('📊 Статус ответа всех меню:', response.status);
        
        if (!response.ok) {
            throw new Error(`❌ Ошибка загрузки всех меню: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('✅ Все меню получены:', data);
        return data;
    } catch (error) {
        console.error('❌ Ошибка получения всех меню:', error);
        return null;
    }
};