
```markdown
# FinSim

Финансовый симулятор с фронтендом на Next.js и бэкендом на Spring Boot.

## Структура проекта

- `app/` — фронтенд на Next.js
- `components/`, `lib/` — UI и игровая логика
- `backend/` — Spring Boot backend

## Требования

- Node.js 20+
- npm или pnpm
- Java 17+
- Maven

## Установка

### Фронтенд

```bash
npm install
```

### Бэкенд

```bash
cd backend
./mvnw -q compile
```

## Запуск

### Фронтенд

```bash
npm run dev
```

Открыть: `http://localhost:3000`

### Бэкенд

```bash
cd backend
./mvnw spring-boot:run
```

Бэкенд: `http://localhost:8080`

## API

- `GET http://localhost:8080/` — статус сервиса
- `GET http://localhost:8080/api/game/state` — состояние игры
- `POST http://localhost:8080/api/game/save` — сохранить состояние

## Настройка

Создай `.env.local` в корне:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
```

## Git

```bash
git add .
git commit -m "Добавлен README и настроен frontend/backend"
git push origin main
```
```

4. Сохрани файл (`Cmd+S`)
5. Затем в терминале:

```bash
git add README.md
git commit -m "Add README with setup instructions"
git push origin main
```