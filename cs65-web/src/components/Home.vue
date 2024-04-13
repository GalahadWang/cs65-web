<!-- Home.vue -->
<template>
  <div class="home">
    <div class="sidebar">
      <Sidebar/>
    </div>
    <div class="content">
      <router-view />
    </div>
  </div>
</template>

<script>
import Sidebar from './Sidebar.vue'

export default {
  components: {
    Sidebar
  }
}
</script>

<style>
.home {
  display: flex;
  padding: 20px;
}

.content {
  flex: 1;
  margin-left: 100px;
}
</style>
