import { lazy } from 'react'
import CategoryPage from '../pages/category/Page'

const Dashboard = lazy(() => import('../pages/protected/Dashboard'))
const Welcome = lazy(() => import('../pages/protected/Welcome'))
const Transactions = lazy(() => import('../pages/protected/Transactions'))


const routes = [
    {
        path: '/dashboard', // the url
        component: Dashboard, // view rendered
    },
    {
        path: '/category', // the url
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
]

export default routes
