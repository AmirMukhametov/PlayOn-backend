Cinema Backend API

Простой backend-сервер для аутентификации пользователей с использованием Node.js, Express, MongoDB и JWT. Поддерживает регистрацию и вход, аутентификацию через httpOnly cookie.
Технологии

    Node.js — среда выполнения

    Express — веб-фреймворк

    MongoDB + Mongoose — база данных и ODM

    bcryptjs — хеширование паролей

    jsonwebtoken — создание и проверка JWT

    dotenv — управление переменными окружения

Установка

    Клонируйте репозиторий:
    bash

    git clone <url-репозитория>
    cd <имя-папки>

    Установите зависимости:
    bash

    npm install

    Создайте файл .env в корне проекта и укажите следующие переменные (пример в .env.example):
    text

    PORT=3001
    MONGODB_URL=mongodb://localhost:27017/cinema
    JWT_SECRET=your_super_secret_key_change_me

    Убедитесь, что MongoDB запущена локально или доступна по указанному URL.

Запуск

    Режим разработки (с авто-перезагрузкой через nodemon):
    bash

    npm run dev


Сервер запустится на http://localhost:3001 (или порт из .env).
Структура проекта
text

.
├── controllers
│   └── authController.js      # логика регистрации/входа
├── lib
│   └── utils.js               # генерация JWT и установка cookie
├── models
│   └── user.model.js          # схема пользователя Mongoose
├── routes
│   └── authRouter.js          # маршруты аутентификации
├── .env                        # переменные окружения (не в git)
├── .gitignore
├── index.js                    # точка входа
├── package.json
└── README.md

API Endpoints
Регистрация нового пользователя

POST /api/auth/signup

Тело запроса (JSON):
json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepassword"
}

Успешный ответ (201 Created):
json

{
  "message": "Пользователь успешно зарегистрирован",
  "user": {
    "id": "60f7b0b9e6a3c12d4c8e9f7a",
    "email": "john@example.com",
    "username": "john_doe"
  }
}

Возможные ошибки:

    400 — пользователь с таким email уже существует

    500 — ошибка сервера

Вход пользователя

POST /api/auth/login

Тело запроса (JSON):
json

{
  "email": "john@example.com",
  "password": "securepassword"
}

Успешный ответ (200 OK):
json

{
  "message": "Успешный вход",
  "user": {
    "id": "60f7b0b9e6a3c12d4c8e9f7a",
    "email": "john@example.com",
    "username": "john_doe"
  }
}

При успешном входе в браузере автоматически устанавливается httpOnly cookie с именем jwt, содержащая JWT-токен.

Возможные ошибки:

    400 — неверный email или пароль (сообщение может уточнять, но лучше общее)

    500 — ошибка сервера

