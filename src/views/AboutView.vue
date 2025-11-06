<template>
  <div class="about">
    <h1>关于页面</h1>
    <p>这是Vue项目的关于页面视图</p>
    <router-link to="/">返回首页</router-link>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style scoped>
.about {
  padding: 20px;
}

h1 {
  color: #333;
}

p {
  color: #666;
}
</style>