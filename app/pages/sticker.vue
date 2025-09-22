<template>
<div class="sticker">
  <the-sticker />
  <mock-section v-for="i in 7" key="i" class="sticker__section" />
</div>
</template>

<script setup lang='ts'>

</script>

<style scoped lang='scss'>
.sticker {
 display: grid;
 gap: 3rem;
}
</style>
