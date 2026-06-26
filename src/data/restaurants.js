import { getRestaurants } from '../services/apiService';

// Данные ресторанов теперь загружаются с сервера
export let RESTAURANTS = [];

// Загрузка ресторанов с сервера через прокси
export const loadRestaurantsFromServer = async () => {
    try {
        const data = await getRestaurants();
        RESTAURANTS = data;
        console.log('Рестораны загружены через прокси:', data);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки ресторанов с сервера:', error);
        return [];
    }
};

// Функция получения полного адреса
export function getFullAddress(restaurant) {
    let address = restaurant.street || restaurant.address || '';
    if (restaurant.houseNumber) {
        address += `, ${restaurant.houseNumber}`;
    }
    if (restaurant.floor && restaurant.floor > 0) {
        address += `, ${restaurant.floor} этаж`;
    }
    if (restaurant.city) {
        address += `, ${restaurant.city}`;
    }
    return address || 'Адрес уточняется';
}

// Получение ресторана по ID
export const getRestaurantById = (id) => {
    return RESTAURANTS.find(r => r.id === id);
};

// Получение ресторана по названию
export const getRestaurantByName = (name) => {
    return RESTAURANTS.find(r => r.name.toLowerCase() === name.toLowerCase());
};