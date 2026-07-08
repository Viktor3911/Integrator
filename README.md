# KidsConnect — интегратор детских кружков

Учебный проект: верстка двух страниц по макету Figma на Vue 3 + Vite.

- **Каталог кружков** — поиск, табы, карточки по секциям, панель фильтров с раскрывающимся каталогом.
- **Страница кружка** — информация о наборе, группы, расписание, описание и содержание программы (аккордеон).

## Ссылки

- Макет Figma: https://www.figma.com/design/IFhXTXNatqTXHQGZ8YXgiO/Integrator
- GitHub Pages: https://Viktor3911.github.io/Integrator/

## Стек

- Vue 3 (Composition API, `<script setup>`)
- Vue Router 4
- Vite
- Деплой: GitHub Actions → GitHub Pages

## Запуск

```bash
npm install
npm run dev      # дев-сервер
npm run build    # сборка в dist/
npm run preview  # предпросмотр сборки
```

## Структура

```
src/
  assets/icons/   # иконки и логотип, экспортированные из Figma (SVG)
  components/     # AppHeader, ClubCard, FiltersPanel, ScheduleRow
  data/clubs.js   # контент страниц из макета
  pages/          # CatalogPage, ClubPage
  router/         # роуты: / и /club/:id
  styles/         # переменные (цвета/шрифты из макета) и базовые стили
design/           # референсы — рендеры фреймов макета
```
