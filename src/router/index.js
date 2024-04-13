import Vue from 'vue'
import Router from 'vue-router'
import Dashboard from '@/components/Dashboard'
import Home from '@/components/Home'
import Content from '@/components/Content'
import Search from '@/views/Search'
import HomeTab from '@/components/HomeTab'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
      children: [
        {
          path: 'HomeTab',
          name: 'HomeTab',
          component: HomeTab
        },
        {
          path: 'Dashboard',
          name: 'Dashboard',
          component: Dashboard
        },
        {
          path: 'Search',
          name: 'Search',
          component: Search
        }
      ]
    }
  ]
})
