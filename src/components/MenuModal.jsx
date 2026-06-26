import React, { useState, useEffect } from 'react';
import { getMenu } from '../services/apiService';

const MenuModal = ({ restaurantName, onClose }) => {
    const [menuData, setMenuData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadMenu = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getMenu(restaurantName);
                setMenuData(data);
            } catch (err) {
                setError('Не удалось загрузить меню');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadMenu();
    }, [restaurantName]);

    // Закрытие по Escape
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (loading) {
        return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h2>⏳ Загрузка меню...</h2>
                    <p style={{ color: '#7f8c8d' }}>Пожалуйста, подождите</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h2>❌ Ошибка</h2>
                    <p>{error}</p>
                    <button onClick={onClose} style={{ marginTop: '12px', padding: '10px 20px', border: 'none', borderRadius: '8px', cursor: 'pointer', background: '#e74c3c', color: 'white' }}>
                        Закрыть
                    </button>
                </div>
            </div>
        );
    }

    if (!menuData || !menuData.menu || menuData.menu.length === 0) {
        return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h2>📋 Меню не найдено</h2>
                    <p style={{ color: '#7f8c8d' }}>Для ресторана "{restaurantName}" меню пока недоступно</p>
                    <button onClick={onClose} style={{ marginTop: '12px', padding: '10px 20px', border: 'none', borderRadius: '8px', cursor: 'pointer', background: '#e74c3c', color: 'white' }}>
                        Закрыть
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2 style={{ marginBottom: '16px', color: '#2c3e50' }}>
                    🍽️ Меню: {menuData.restaurant || restaurantName}
                </h2>
                <div className="menu-list">
                    {menuData.menu.map((item, index) => (
                        <div key={index} className="menu-item" style={{ padding: '12px', border: '1px solid #eee', borderRadius: '8px', marginBottom: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', marginBottom: '4px' }}>
                                <span style={{ fontSize: '15px' }}>{item.name}</span>
                                <span style={{ color: '#27ae60' }}>
                                    {item.price > 0 ? `${item.price} ₽` : 'Цена не указана'}
                                </span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#7f8c8d' }}>
                                <span>🔥 {item.calories} ккал</span>
                                <span>{item.elements}</span>
                            </div>
                        </div>
                    ))}
                </div>
                <button 
                    className="booking-btn" 
                    onClick={() => {
                        window.open('https://t.me/MaestroOfTheRestarauniBot', '_blank');
                    }}
                    style={{
                        marginTop: '12px',
                        padding: '10px 20px',
                        background: 'linear-gradient(45deg, #0088cc, #006699)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        width: '100%',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        transition: 'all 0.3s'
                    }}
                >
                    📅 Забронировать в Telegram
                </button>
                <button 
                    onClick={onClose} 
                    style={{
                        marginTop: '8px',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        width: '100%',
                        fontSize: '14px',
                        background: '#e74c3c',
                        color: 'white'
                    }}
                >
                    Закрыть
                </button>
            </div>
        </div>
    );
};

export default MenuModal;