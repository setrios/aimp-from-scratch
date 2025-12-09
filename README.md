# L-1 - tasks

### Setup
- have node installed (tested on v24.10.0)
- run `node main.js`
- open `http://localhost:3000` in browser

### Pages
- home
- catalog
- detail view
- cart 
- login
- sign up
- sell prompt

### Used libraries/resources
- express - for simle routing and library usage
- ejs
- schema.org
- i18n with data-attrs - changing language in site's footer (intended to reset the language on page reload)
- also, almost all tags described in the task

# L-3 tasks
- Дані з json-server через axios (базовий http-клієнт у api/http.js), класова організація (наприклад, ItemService, ListView, Paginator).

- Фільтр + пошук + сортування на списковій сторінці (параметри в URL або state).

- Пагінація (кнопки або інфініт-скрол) + форма (валидація: required/pattern/min/maxlength). Дані форми зберігаються локально (localStorage) і/або POST у json-server.