import { lazy } from 'react'
import CategoryPage from '../pages/category/Page'
import ListPageAcademy from '../pages/academy/ListPage'
import AddPageAcademy from '../pages/academy/AddPage'

import ListPageTeacher from '../pages/teacher/ListPage'
import AddpageTeacher from '../pages/teacher/AddPage'

const Dashboard = lazy(() => import('../pages/protected/Dashboard'))
const Welcome = lazy(() => import('../pages/protected/Welcome'))
const Transactions = lazy(() => import('../pages/protected/Transactions'))


const routes = [
    {
        path: '/dashboard', // the url
        component: Dashboard, // view rendered
    },
    {
        path: '/categories', // the url
        component: CategoryPage, // view rendered
    },
    {
        path: '/welcome', // the url
        component: Welcome, // view rendered
    },
    {
        path: '/transactions',
        component: Transactions,
    },
    {
        path: '/academies',
        component: ListPageAcademy,
    },
    {
        path: '/academies/add',
        component: AddPageAcademy,
    },
    {
        path: '/teachers',
        component: ListPageTeacher,
    },
    {
        path: '/teachers/add',
        component: AddpageTeacher,
    },
    
]

export default routes
