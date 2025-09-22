<template>
<div class="hello">
  {{hello}}
</div>
</template>

<script setup lang='ts'>
const hello = ref('main page...')
</script>

<style scoped lang='scss'>
.hello {
  color: red;
}
</style>
