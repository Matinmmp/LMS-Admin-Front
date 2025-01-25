import { lazy } from 'react'
import CategoryPage from '../pages/category/Page'
import ListPage from '../pages/academy/ListPage'
import Addpage from '../pages/academy/AddPage'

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
        component: ListPage,
    },
    {
        path: '/academies/add',
        component: Addpage,
    },
    
]

export default routes
