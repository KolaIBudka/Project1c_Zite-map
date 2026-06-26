import React from 'react';

const RestaurantCard = ({ restaurant, onBook }) => {
    const fullAddress = `${restaurant.address}, ${restaurant.housenumber}${restaurant.addressfloor > 0 ? `, ${restaurant.addressfloor} этаж` : ''}`;
    
    return (
        <div style={{ maxWidth: '280px', fontFamily: 'Arial, sans-serif' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#2c3e50' }}>
                {restaurant.fullname || restaurant.name}
            </h3>
            <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>
                📍 {fullAddress}
            </p>
            {restaurant.avgPrice && (
                <p style={{ margin: '5px 0', fontSize: '12px' }}>💰 {restaurant.avgPrice}</p>
            )}
            {restaurant.cuisine && (
                <p style={{ margin: '5px 0', fontSize: '12px' }}>🍽️ {restaurant.cuisine}</p>
            )}
            {restaurant.phone && (
                <p style={{ margin: '5px 0', fontSize: '12px' }}>📞 {restaurant.phone}</p>
            )}
            <button
                onClick={() => onBook(restaurant.id, restaurant.tgBot)}
                style={{
                    marginTop: '12px',
                    padding: '8px 16px',
                    background: 'linear-gradient(45deg, #0088cc, #006699)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    width: '100%',
                    fontSize: '14px',
                    fontWeight: 'bold'
                }}
            >
                Забронировать в Telegram
            </button>
        </div>
    );
};

export default RestaurantCard;