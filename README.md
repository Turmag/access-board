# access-board

Обёртка для доступов к различным сервисам

# Установка

Скачиваем пакет access-board:
```
npm i access-board
```

Или запустите с помощью yarn
```
yarn add access-board
```

Или запустите с помощью pnpm
```
pnpm add access-board
```

# Использование

## Для Vue-приложения
Если у вас vue-приложение, вам достаточно создать файл main.ts внутри директории src, в котором будут все импорты и настройка.
Мы импортируем стили, а также приложение, в которое прокидываем параметры.
Всего 6 параметров: 
1. path - путь до Api, где будут делаться запросы на авторизацию (authorize), проверку авторизации (checkAccessToken) и получение сервисов (getServices). Примеры Api можете найти в директории api в этом репозитории.
2. darkModeName - название переменной для хранения состояния тёмной темы
3. savedDarkModeName - название переменной для понимания, сохранили ли мы вручную настройки тёмной темы (это нужно, так как по умолчанию используется системная тема)
4. scrollPositionName - параметр для сохранения позиции скролла
5. accessTokenName - название accessToken'а для приложения
6. refreshTokenName - название refreshToken'а для приложения

Вот пример конфигурации:
```
import 'access-board/style.css';
import { app } from 'access-board';

app.provide('path', import.meta.env.BASE_URL.replace(/\/$/, ''));
app.provide('darkModeName', 'isDarkModeTest');
app.provide('savedDarkModeName', 'isSavedDarkModeTest');
app.mount('#app');
```

Затем в файле index.html нужно будет подключить файл main.ts:
```
<script type="module" src="/src/main.ts"></script>
```
Не забудьте, что в проекте, в котором вы это используете, должен быть установлен пакет для поддержки TypeScript - typescript.

Установить его просто:
```
npm i typescript --save-dev
```
Или с помощью yarn
```
yarn add typescript --dev
```
Или запустите с помощью pnpm
``` 
pnpm add typescript --save-dev
```

# Деплой

Для первой установки нужны Node.js, npm, tar и SSH. Если отсутствует `api/vendor/firebase/php-jwt/src`, выполните `composer install --working-dir=api --no-dev`. На сервере нужны PHP, tar и Apache с mod_rewrite. SSH-адрес и каталог заданы в `node-files/deploy.js`, путь сайта `/access-board/` задан в `vite.config.ts`.

- `npm run deploy:check` собирает сайт и показывает содержимое архива без отправки.
- `npm run deploy` собирает сайт в `dist-site/` и загружает его вместе с API за одно SSH-подключение. Короткая команда — `npm run bd`.
- `npm run dapi` загружает только PHP, зависимости и `.htaccess`. Для проверки используйте `npm run dapi -- --dry-run`.
- `yarn release:check` показывает локальную версию, текущую `latest` в npm и версию следующего релиза без изменения файлов и публикации.
- `yarn release` или `npm run release` запрашивает `latest` в npm и устанавливает в `package.json` следующий патч. Например, при `latest` равной `0.2.8` локальные версии `0.2.7`, `0.2.8` и `0.2.12` станут `0.2.9`, а `0.2.9` останется без изменений. Если проверка не удалась, релиз останавливается до записи версии.

После проверки команда собирает Vue-библиотеку в `dist/`, загружает API и публикует пакет в npm. Заранее войдите в npm. Команда не создаёт коммитов и тегов Git. Если публикация не удалась, повторный запуск `yarn release` сохранит ту же версию, пока `latest` не изменилась, и снова загрузит API.

Команды обновляют файлы на месте. Они не удаляют старые ресурсы и не загружают `files/services.json`. Для первой установки подготовьте этот файл отдельно и закройте прямой HTTP-доступ к нему. Деплой перезаписывает `api/functions.php`. Для реальных данных задайте в окружении PHP `ACCESS_BOARD_JWT_SECRET`, `ACCESS_BOARD_REFRESH_SECRET` и `ACCESS_BOARD_PASSWORD_MD5` (MD5 пароля в текущем формате приложения). Без них остаются демонстрационные значения.

# Тестирование
Вы можете скопировать этот репозиторий. Здесь уже настроено. Как протестировать:
1. Сделайте клон репозитория:
```
git clone https://github.com/Turmag/access-board.git
```
2. Разверните окружение, установив все необходимые пакеты:
```
npm i
```
Или с помощью yarn
```
yarn
```
Или с помощью pnpm
```
pnpm
```
3. Запустите приложение:
```
npm run dev
```
Или с помощью yarn
```
yarn dev
```
Или с помощью pnpm
```
pnpm dev
```
4. Зайдите, набрав пароль **test**
5. Оцените интерфейс :)
