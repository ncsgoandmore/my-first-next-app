# next-routing-control-point

Практическая работа по Next.js. Реализованы App Router, серверная и клиентская страницы, динамический блог и API.

## Запуск

```bash
npm install
npm run dev
```

Проверка production-сборки: `npm run build`, затем `npm start`.

## Маршруты

- `/` — главная со ссылками на статьи.
- `/about` — асинхронный Server Component, получающий данные через `await getInfo()`.
- `/about/Counter` — клиентская кнопка со счётчиком, подключённая к странице About.
- `/blog/nextjs-vvedenie` и `/blog/react-osnovy` — статические страницы, созданные через `generateStaticParams` и динамический сегмент `[slug]`.
- `/api/hello` — GET-маршрут, возвращающий `{"message":"Hello from Next.js!"}`.
- `/server-demo` — асинхронный Server Component с серверным временем; сообщение выводится в терминал сервера.
- `/client-demo` — Client Component со счётчиком и вызовом Server Action `greet` из `app/actions.ts`.
- `/products/1` и `/products/2` — динамический маршрут карточки товара: данные готовит сервер, кнопка «В корзину» работает на клиенте. Для неизвестного id выводится «Товар не найден».

## Краткие ответы

Next.js добавляет к React маршрутизацию, серверный рендеринг, оптимизацию и API. App Router строит маршруты по папкам, а `page.tsx` задаёт содержимое страницы. Server Components выполняются на сервере и могут быть асинхронными; Client Components с директивой `use client` нужны для хуков и обработчиков событий браузера. `generateStaticParams` заранее сообщает динамическим маршрутам список параметров для генерации. API-маршрут создаётся в `route.ts` экспортом функции `GET`.

## Контрольная точка: маршрутизация, layouts и templates

- Статические маршруты `/about` и `/blog` имеют собственные `page.tsx`.
- Динамический маршрут `/blog/[id]` принимает типизированный `params: Promise<{ id: string }>`; вложенный `/blog/[id]/[commentId]` принимает оба параметра.
- Клиентский `app/components/Nav.tsx` использует `Link` и `usePathname()`: активный раздел получает класс `active` и `aria-current="page"`.
- Корневой `layout.tsx` сохраняет состояние счётчика при переходах между дочерними маршрутами. `template.tsx` создаёт новый экземпляр при каждом переходе, поэтому его счётчик сбрасывается. Это удобно проверить на переходе «О нас» → «Блог».
- Раздел `/courses` использует вложенный `app/courses/layout.tsx` с боковым меню. Страницы `/courses/1`, `/courses/2`, `/courses/3` строятся динамическим сегментом `[courseId]`.
- В проекте также остаются учебные примеры `/server-demo`, `/client-demo`, `/products/1`, `/api/hello`.

Проверка: `npm install`, `npm run build`, затем `npm start`.
