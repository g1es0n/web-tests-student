# UI тесты Testboard

Учебный проект школы QA Авито на **JavaScript и Playwright Test** для сайта [Testboard](https://testboard.avito.com/).

В этом форке тест пустой формы входа перенесён на Page Object и добавлен тест профиля с входом через API. Лабораторная работа продолжает этот же проект.

## Задания

| Задание | Результат |
| --- | --- |
| [Практика по автоматизации UI](docs/01-first-test.md) | Тест пустой формы с проверками ошибок email и пароля |
| [Практика по архитектуре](docs/02-architecture.md) | Два независимых теста: пустая форма и проверка email в профиле после входа через API |
| [Лабораторная работа](docs/03-laboratory.md) | Следующее задание: 5 тестов на публикацию объявления и 5 на избранное |

## Подготовка

1. Установите [Node.js](https://nodejs.org/en/download) версии 22.15 или новее и [Git](https://git-scm.com/downloads). Используйте WebStorm или VS Code.
2. На странице [qa-course-avito/web-tests-student](https://github.com/qa-course-avito/web-tests-student) нажмите **Fork**, выберите свой аккаунт и затем **Create fork**.
3. В своём форке нажмите **Code** и скопируйте HTTPS-адрес. Клонируйте именно свой репозиторий:

```bash
git clone https://github.com/YOUR_GITHUB_LOGIN/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
```

В команде замените YOUR_GITHUB_LOGIN на свой GitHub-логин. Если при создании форка изменили имя репозитория, используйте его адрес и название папки. Для отправки изменений настройте [аутентификацию GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github).

Для сценария «Вход через API» скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD` данными учебного аккаунта. `BASE_URL` можно указать для другого стенда. По умолчанию тесты используют `https://testboard.avito.com`. Тест пустой формы работает без `.env`.

## Запуск и отладка

```bash
# Все тесты проекта
npm test

npm test -- tests/practice -g "пустая форма"
npm test -- tests/practice -g "вход через API"
npm test -- tests/practice --repeat-each=3

# Запуск с видимым браузером
npm test -- --headed

# Пошаговая отладка в Playwright Inspector
npm test -- --debug

# Интерактивный режим Playwright
npm test -- --ui

# Открыть HTML-отчёт после запуска
npm run report
```

При падении Playwright сохраняет screenshot и trace в test-results. В HTML-отчёте можно открыть trace; локально его также можно посмотреть командой `npx playwright show-trace`, указав путь к trace.zip. Результаты запусков и данные сессии исключены из Git.

## Структура тестов

- [`pages/`](pages/) хранит локаторы и действия главной страницы, формы входа и профиля.
- [`helpers/auth.js`](helpers/auth.js) получает сессию через API и сохраняет её в `localStorage`.
- [`fixtures/auth.fixture.js`](fixtures/auth.fixture.js) готовит авторизованную страницу `authedPage`.
- [`configs/environment.js`](configs/environment.js) загружает настройки стенда и учётные данные из окружения.
- [`tests/practice/login.spec.js`](tests/practice/login.spec.js) проверяет сообщения пустой формы и email учебного аккаунта в профиле.

## Сохранение работы

После выполнения задания проверьте состав изменений, создайте коммит и отправьте его в свой форк:

```bash
git status
git add -- .env.example README.md configs fixtures helpers pages playwright.config.js tests
git commit -m "Add UI architecture practice"
git push origin main
git rev-parse HEAD
```

Добавьте ссылку на форк в [таблицу практики](https://docs.google.com/spreadsheets/d/1QeXAQbh66k6lQUK_89-IaOyZE16-TndbszdNvIy-VGA/edit?gid=0#gid=0) и передайте преподавателю SHA проверенного коммита.

В Git не должны попадать .env, пароли, токены, сохранённые сессии, node_modules и результаты запусков. Перед отправкой проверяйте `git diff --cached`.

## Полезные ссылки

- [Playwright на JavaScript](https://playwright.dev/docs/intro)
- [Локаторы](https://playwright.dev/docs/locators)
- [Проверки expect](https://playwright.dev/docs/test-assertions)
- [Page Object — к практике по архитектуре](https://playwright.dev/docs/pom)
- [Спецификация API Testboard — к лабораторной](https://testboard.avito.com/docs/swagger.json)
- [Как сделать форк репозитория](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo)
