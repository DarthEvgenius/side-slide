export default defineEventHandler(async (event) => {
  // Генерируем массив из 3 URL-адресов
  // Мы не можем вернуть сами бинарные данные через $fetch, поэтому просто возвращаем URL.
  // Чтобы избежать кеширования на уровне CDN, добавляем случайный параметр.
  const imageUrls = Array.from({ length: 3 }, () =>
    `https://cataas.com/cat?cacheBuster=${Math.random()}`
  )

  return imageUrls
})