import Vue from 'vue'
import VueRouter from 'vue-router'
import PCHome from '@/views/pc/Home.vue'
import MobileHome from '@/views/mobile/Home.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/pc'
  },
  {
    path: '/pc',
    name: 'PCHome',
    component: PCHome
  },
  {
    path: '/mobile',
    name: 'MobileHome',
    component: MobileHome
  }
]

const router = new VueRouter({
  mode: 'hash',
  routes
})

export default router
