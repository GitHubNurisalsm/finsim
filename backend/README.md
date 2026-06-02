# finsim-backend

Spring Boot backend for the FinSim financial simulator.

## Запуск

1. Перейти в папку backend:
   ```bash
   cd backend
   ```

2. Запустить проект через Maven:
   ```bash
   ./mvnw spring-boot:run
   ```

3. Открыть API:
   - `http://localhost:8080/api/game/state`
   - `http://localhost:8080/api/game/save`

## Что установлено

- Spring Boot 3.2
- Spring Web
- Spring Data JPA
- H2 Database
- DevTools

## Использование с фронтендом

Фронтенд Next.js может обращаться к бэкенду по адресу `http://localhost:8080`.

Доступные API:
- `GET http://localhost:8080/api/game/state`
- `POST http://localhost:8080/api/game/save`

Проверка статуса сервиса:
- `GET http://localhost:8080/`

Можно также задать URL бэкенда через переменную окружения:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
```
