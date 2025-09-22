<template>
<div
  class="card"
  :style="{
    '--is-opened': isOpened ? 1 : 0,
    width: isOpened ? '280px' : 'var(--image-size)'
  }"
  @mouseenter="isOpened = true"
  @mouseleave="isOpened = false"
>
  <div class="card__content">
    <p
      v-show="isOpened"
      class="card__title"
    >
      Консультация эксперта
    </p>

    <button v-show="isOpened" class="btn card__btn">
      Получить консультацию
    </button>

    <img
      v-if="!isOpened"
      class="card__arrow"
      src="/assets/images/arrow-left.svg"
      alt="arrow"
    >
  </div>
  
  <div
    class="card__images"
  >
    <div
    v-for="(imageUrl, index) in catImageUrls"
    class="card__image"
    :style="{
      '--offset-y': isOpened ? '0px' : `calc(var(--offset-size) * ${index})`,
      '--offset-x': isOpened ? `calc(var(--offset-size) * ${index})` : '0px',
    }"
    >
      <img
        :key="index + imageUrl"
        :src="imageUrl"
        alt="котик"
        width="64"
        height="64"
      />
    </div>
  </div>
</div>
</template>

<script setup lang='ts'>
const { data: catImageUrls, error } = await useFetch('/api/cats');

if (error.value) {
  console.warn('Image load error!', error.value)
}

const isOpened = ref(false)

</script>

<style scoped lang='scss'>
.card {
  --image-size: 64px;
  --card-height: 266px;
  --offset-size: 44px;
  
  height: var(--card-height);
  width: min-content;
  min-width: var(--image-size);

  background-color: var(--bg-color-secondary);
  border-radius: 14px;

  position: fixed;
  top: 50%;
  right: 1rem;
  z-index: 100;

  transition: width 400ms;

  &__content {
    height: 100%;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  &__btn {
    --bg: var(--bg-color-main);

    padding-block: 1.25em;
    
    color: var(--primary-color);
    font-size: 1rem;
    font-weight: 500;
    
    box-shadow: 0 4px 25px var(--bd-color);
    opacity: 0;
    animation: content-in 200ms ease 200ms 1 normal forwards;
  }

  &__title {
    margin-inline: auto;
    width: min-content;
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 1.2;
    text-align: center;
    text-shadow: 0 5px 5px var(--secondary-color);

    opacity: 0;
    animation: content-in 200ms ease 200ms 1 normal forwards;
  }

  &__images {
    --x-translate-calc: calc((var(--offset-size) * -1 * var(--is-opened)) - 50%);
    --y-translate-calc: calc((var(--offset-size) * 2 * (var(--is-opened) - 1)) - 60%);
    
    width: var(--image-size);
    height: var(--image-size);

    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(var(--x-translate-calc), var(--y-translate-calc));
    transition: transform 400ms;
  }

  &__image {
    --offset-x: 0px;
    --offset-y: 0px;

    width: var(--image-size);
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 1rem;
    border: 3px solid var(--bg-color-secondary);

    position: absolute;
    transform: translate(var(--offset-x), var(--offset-y));

    transition: transform 400ms;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
  }

  &__arrow {
    margin-top: auto;
    opacity: 0;
    animation: content-in 200ms ease 300ms 1 normal forwards;
  }
}

@keyframes content-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
