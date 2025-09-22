<template>
<div class="page">
  <TheHeader />
  <slot />
</div>
</template>

<script setup lang='ts'>

</script>

<style scoped lang='scss'>
.page {
  min-height: 100vh;
  max-width: 1280px;
  margin-inline: auto;
  overflow: hidden;
}
</style>
