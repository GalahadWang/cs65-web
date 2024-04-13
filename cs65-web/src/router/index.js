import Vue from 'vue'
import Router from 'vue-router'
import Dashboard from '@/components/Dashboard'
import Home from '@/components/Home'
import Search from '@/views/Search'
import Content from '@/components/Content'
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
          path: '/',
          name: 'Content',
          component: Content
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
        },
        {
          path: 'HomeTab',
          name: 'HomeTab',
          component: HomeTab
        },
      ]
    }
  ]
})
