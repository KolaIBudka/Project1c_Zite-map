const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// Логируем все запросы
app.use((req, res, next) => {
    console.log(`📡 ${req.method} ${req.url}`);
    next();
});

// Прокси для всех запросов к /api (исправленный синтаксис)
app.use('/api', async (req, res) => {
    try {
        // Формируем URL для реального сервера
        const targetUrl = req.url;
        const url = `http://projects1c.jirnobruh.ru:28683/1cProject3Course/hs${targetUrl}`;
        
        console.log(`🔄 Прокси: ${req.method} ${url}`);
        
        const response = await axios({
            method: req.method,
            url: url,
            headers: {
                'Authorization': 'Basic ' + Buffer.from('Администратор:123').toString('base64'),
                'Content-Type': 'application/json'
            },
            data: req.body
        });
        
        console.log(`✅ Ответ: ${response.status}`);
        res.json(response.data);
    } catch (error) {
        console.error(`❌ Ошибка:`, error.message);
        if (error.response) {
            console.error(`   Статус: ${error.response.status}`);
            res.status(error.response.status).json(error.response.data);
        } else {
            res.status(500).json({ error: error.message });
        }
    }
});

// Тестовый эндпоинт
app.get('/test', (req, res) => {
    res.json({ message: '✅ Прокси-сервер работает!' });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`\n🚀 Прокси-сервер запущен на http://localhost:${PORT}`);
    console.log(`📡 Тестовый эндпоинт: http://localhost:${PORT}/test`);
    console.log(`📡 API через прокси: http://localhost:${PORT}/api/restaurants/restaurants\n`);
});