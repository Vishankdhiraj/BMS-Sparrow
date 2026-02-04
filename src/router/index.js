import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/MainPage/LoginPage.vue'
import LandingPage from '@/views/MainPage/LandingPage.vue'
import ProductPage from '@/views/MainPage/ProductPage.vue'

const routes = [

  {
    path: '/',
    name: 'login',
    component: Login
  },
  {
    path: '/Landing',
    name: 'landing',
    component : LandingPage,
    children : [
      {
        path: 'about',
            component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')

      },
       {
        path: '',
          component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue') 
       },
       {
        path: 'CustomerPage',
        component: () => import('@/views/CustomersPage.vue')
       },
       {
        path: 'ProductPage',
        name:"product",
        component : ProductPage
       }
    ]

  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
