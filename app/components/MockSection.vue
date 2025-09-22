<template>
<section class="mock">
  <p class="mock__text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, et sint? Dignissimos accusamus laborum omnis facere voluptate temporibus atque odit dolore ullam perspiciatis cumque pariatur corporis at magnam quod quasi architecto ratione, aspernatur quibusdam eum deserunt iure quisquam praesentium suscipit. Saepe fugiat consequatur ut. At, eveniet dolore nisi odit beatae, provident officia eum cumque fuga officiis perferendis, deserunt porro error amet adipisci dolorem nihil vel eos sint explicabo magnam. Nesciunt pariatur facere earum autem, ad maiores, quo modi soluta cupiditate excepturi odio impedit sit, dicta minus omnis perferendis aliquid magnam est mollitia! Dolorum illum cumque quam. Tenetur corrupti ipsa sequi.</p>

  <p class="mock__text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae alias deleniti veritatis, exercitationem asperiores porro minima tempora amet suscipit qui dicta laborum corrupti voluptas id debitis. Fuga hic labore quo.</p>

  <p class="mock__text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores animi debitis voluptatum tempora obcaecati cum minima a laudantium excepturi omnis iusto quam nobis deserunt voluptas, rem possimus dolorum non. Similique laboriosam laudantium voluptas ad nostrum reprehenderit, quidem aspernatur fugit dolorem quo sunt atque! Maxime, numquam? Dolor, numquam. Hic, explicabo nisi!</p>
</section>
</template>

<script setup lang='ts'>

</script>

<style scoped lang='scss'>
.mock {
  padding-block: 1rem;
  
  &__text {
    font-size: 1.2rem;
    text-wrap: pretty;

    &:first-child {
      columns: 2;
      column-gap: 1rem;
    }

    &:not(:last-child) {
      margin-bottom: 1.5rem;
    }
  }
}
</style>
