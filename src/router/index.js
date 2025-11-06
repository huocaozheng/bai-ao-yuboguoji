import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('../views/ServicesView.vue')
  },
  {
    path: '/doctors',
    name: 'doctors',
    component: () => import('../views/DoctorsView.vue')
  },
  {
    path: '/appointment',
    name: 'appointment',
    component: () => import('../views/AppointmentView.vue')
  },
  {
    path: '/appointment/clinic',
    name: 'clinicAppointment',
    component: () => import('../views/AppointmentClinicView.vue')
  },
  {
    path: '/appointment/department',
    name: 'departmentAppointment',
    component: () => import('../views/AppointmentDepartmentView.vue')
  },
  {
    path: '/appointment/doctor',
    name: 'doctorAppointment',
    component: () => import('../views/AppointmentDoctorView.vue')
  },
  {
    path: '/appointment/time',
    name: 'timeAppointment',
    component: () => import('../views/AppointmentTimeView.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router