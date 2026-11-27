import {creatRouter, createWebhistory} from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CourseView from '../views/CourseView.vue'

const routes = [
    { path: '/', component: HomeView},
    { path: '/cours/:id', component: CourseView}
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
