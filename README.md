# JellyGlass

An Apple TV-inspired theme for Jellyfin Web, with translucent controls, soft borders and episode cards that pick up color from the backdrop.

![JellyGlass on a sample Jellyfin details page](preview.png)

## Installation

In Jellyfin, open **Dashboard → Branding → Custom CSS**, replace the current CSS with this line, save, and reload the client.

```css
@import url("https://cdn.jsdelivr.net/gh/BrainDeLook/JellyGlass@v2.13.1/jellyfin-night-screen.css");
```

For installation without a CDN, download the [full CSS file](https://github.com/BrainDeLook/JellyGlass/releases/latest/download/jellyfin-night-screen.css) and paste its contents into the same field. Enable **Backdrops** and the **details banner** in your display settings to see the artwork through the glass.

If the import fails in Jellyfin Media Player 1.x, paste the full CSS. Scroll blur works with CSS in clients that support scroll-driven animations. Older clients can use [the optional script](jellyglass-player-scroll.js) through [JavaScript Injector](https://github.com/n00bcodr/Jellyfin-JavaScript-Injector).

## Установка

Открой **Панель управления → Оформление → Настраиваемый CSS-код**, замени содержимое поля этой строкой, сохрани и обнови Jellyfin.

```css
@import url("https://cdn.jsdelivr.net/gh/BrainDeLook/JellyGlass@v2.13.1/jellyfin-night-screen.css");
```

Для установки без CDN скачай [полный CSS](https://github.com/BrainDeLook/JellyGlass/releases/latest/download/jellyfin-night-screen.css) и вставь его в то же поле. Чтобы фон просвечивал через стекло, включи фоновые изображения и баннер на странице фильма или сериала в настройках отображения.

Если импорт не срабатывает в Jellyfin Media Player 1.x, вставь полный CSS. Для размытия при прокрутке с одним CSS нужна поддержка анимаций прокрутки. В старых клиентах можно добавить [дополнительный скрипт](jellyglass-player-scroll.js) через [JavaScript Injector](https://github.com/n00bcodr/Jellyfin-JavaScript-Injector).

The theme uses Jellyfin Web's Dark theme as its base. The appearance depends on the client and its support for custom CSS and background blur.
