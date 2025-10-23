import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import ListPeople from '../views/ListPeople.vue'
import Appointment from '../views/Appointment.vue'

const routes = [
    { path: '/login', component: Login },
    { path: '/people', component: ListPeople, name:"people", meta: { requiresAuth: true }},
    { path: '/appointment', component: Appointment, name:"appointment", meta: { requiresAuth: true }}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
    let token = localStorage.getItem("token");
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

    if(to.fullPath =='/login' && token){
        next('/people')
    }
    
    if (requiresAuth) {

        if (token) {
            next()
        }else{
            next('/login')
        }
    } else {
        next()
    }


})

export default router