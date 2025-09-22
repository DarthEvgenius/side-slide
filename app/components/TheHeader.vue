<template>
<div class="header">
  <NuxtLink
    to="/"
    class="btn"
  >
    To main
  </NuxtLink>

  <NuxtLink
    to="/sticker"
    class="btn"
  >
    To Sticker
  </NuxtLink>
</div>
</template>

<script setup lang='ts'>

</script>

<style scoped lang='scss'>
.header {
  padding: 1rem;
  display: flex;
  gap: 1rem;
}
</style>
