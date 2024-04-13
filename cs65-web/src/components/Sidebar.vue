<!-- Sidebar.vue -->
<template>
  <div class="sidebar">
    <router-link to="/" class="sidebar-link"><i class="el-icon-menu"></i>&nbsp;&nbsp;Home</router-link>
    <router-link to="/dashboard" class="sidebar-link"><i class="el-icon-data-board"></i>&nbsp;&nbsp;Dashboard</router-link>
    <router-link to="/Search" class="sidebar-link"><i class="el-icon-search"></i>&nbsp;&nbsp;Search</router-link>
    <router-link to="/HomeTab" class="sidebar-link"><i class="el-icon-search"></i>&nbsp;&nbsp;HomeTab</router-link>
  </div>
</template>

<script>
export default {
  name: 'Sidebar'
}
</script>

<style>
.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  width: 200px;
  background-color: #8244FD;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 100px;
}

.sidebar-link {
  padding: 30px;
  color: white;
  text-decoration: none;
  text-align: left;
}

.sidebar-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
</style>
