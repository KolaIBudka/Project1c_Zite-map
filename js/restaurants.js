// Данные ресторанов из БД
const RESTAURANTS = [
    {
        id: "000000001",
        name: "Руки ВВерх",
        fullname: "Ресторан-бар \"Руки ВВерх!\"",
        address: "Красный проспект",
        housenumber: "37",
        addressfloor: 4,
        // Дополнительные поля (нужно будет добавить координаты и ссылку на бота)
        coords: [55.034399, 82.918783],
        tgBot: "https://t.me/your_bot",  // заглушка
        cuisine: "европейская, американская, русская",
        avgPrice: "от 1000 ₽"
    },
    {
        id: "000000002",
        name: "Amsterdam",
        fullname: "Ресторан-бар \"Amsterdam\"",
        address: "Красный проспект",
        housenumber: "17",
        addressfloor: 1,
        coords: [55.026700, 82.920830],
        tgBot: "https://t.me/your_bot",
        cuisine: "европейская",
        avgPrice: "1000–1500 ₽"
    },
    {
        id: "000000005",
        name: "Друзья",
        fullname: "Бар \"Друзья\"",
        address: "Вокзальная магистраль",
        housenumber: "16",
        addressfloor: 2,
        coords: [55.031490, 82.914499],
        tgBot: "https://t.me/your_bot",
        cuisine: "смешанная",
        avgPrice: "бизнес-ланч 210 ₽"
    },
    {
        id: "000000004",
        name: "Три Лося",
        fullname: "Ресторан-бар \"Три Лося\"",
        address: "площадь Карла Маркса",
        housenumber: "5",
        addressfloor: 0,
        coords: [54.982581, 82.892433],
        tgBot: "https://t.me/your_bot",
        cuisine: "европейская, немецкая, чешская, русская",
        avgPrice: "1500–2000 ₽"
    }
];

// Функция получения полного адреса
function getFullAddress(restaurant) {
    let address = restaurant.address;
    if (restaurant.housenumber) {
        address += `, ${restaurant.housenumber}`;
    }
    if (restaurant.addressfloor && restaurant.addressfloor > 0) {
        address += `, ${restaurant.addressfloor} этаж`;
    }
    return address;
}