# КТ 3. Node.js и CI/CD

Приложение на Node.js 20. `GET /` возвращает `KT3 App`, а `GET /health` — `{"status":"ok"}`.

## Локальная проверка

```sh
npm ci
npm run lint
npm test
npm start
```

Во втором терминале:

```sh
curl -i http://localhost:3000/
curl -i http://localhost:3000/health
```

Два юнит-теста проверяют обработчик HTTP через Jest. В CI дополнительно выполняется интеграционный тест, который подключается к PostgreSQL и выполняет `SELECT 1`. При локальном запуске без `PGHOST` этот тест пропускается. Для подключения задаются `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD` и `PGDATABASE`.

## Docker

```sh
docker build -t devops-kt3:local .
docker run --rm -p 127.0.0.1:3000:3000 devops-kt3:local
```

В контейнер копируется только приложение. Для выполнения достаточно стандартного модуля `node:http`. Команда запускается от пользователя `node`.

## Pipeline

Pull request в `develop` или `main` и push в эти ветки запускают `lint → test`. У `test` есть сервис PostgreSQL 16 с `pg_isready`. Runner подключается к сервису через динамически назначенный порт. Разрешение на запись пакетов получает только `build-and-push`. Он выполняется после успешных тестов при push в `main` и публикует один образ в GHCR под тегами `latest` и полного SHA коммита.

Ветка используется для учебной демонстрации падения CI.
