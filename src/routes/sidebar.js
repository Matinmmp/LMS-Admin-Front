import Squares2X2Icon from '@heroicons/react/24/outline/Squares2X2Icon'
import WalletIcon from '@heroicons/react/24/outline/WalletIcon'
import Cog6ToothIcon from '@heroicons/react/24/outline/Cog6ToothIcon'
import CurrencyDollarIcon from '@heroicons/react/24/outline/CurrencyDollarIcon'


const iconClasses = `h-6 w-6`
const submenuIconClasses = `h-5 w-5`

const routes = [

    {
        path: '/app/dashboard',
        icon: <Squares2X2Icon className={iconClasses} />,
        name: 'Dashboard',
    },

    {
        path: '/app/categories', // url
        icon: <CurrencyDollarIcon className={iconClasses} />, // icon component
        name: 'Category', // name that appear in Sidebar
    },

    {
        path: '', //no url needed as this has submenu
        icon: <Cog6ToothIcon className={`${iconClasses} inline`} />, // icon component
        name: 'Academy', // name that appear in Sidebar
        submenu: [
            {
                path: '/app/academies',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Acadmies',
            },
            {
                path: '/app/academies/add',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Add',
            },
        ]
    },

    {
        path: '', //no url needed as this has submenu
        icon: <Cog6ToothIcon className={`${iconClasses} inline`} />, // icon component
        name: 'Teacher', // name that appear in Sidebar
        submenu: [
            {
                path: '/app/teachers',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Teachers',
            },
            {
                path: '/app/teachers/add',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Add',
            },
        ]
    },

    {
        path: '', //no url needed as this has submenu
        icon: <Cog6ToothIcon className={`${iconClasses} inline`} />, // icon component
        name: 'Course', // name that appear in Sidebar
        submenu: [
            {
                path: '/app/courses',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Courses',
            },
            {
                path: '/app/courses/add',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Add',
            },
        ]
    },

    {
        path: '/app/blogCategories', // url
        icon: <CurrencyDollarIcon className={iconClasses} />, // icon component
        name: 'Blog Category', // name that appear in Sidebar
    },
    {
        path: '', //no url needed as this has submenu
        icon: <Cog6ToothIcon className={`${iconClasses} inline`} />, // icon component
        name: 'Blogs', // name that appear in Sidebar
        submenu: [
            {
                path: '/app/blogs',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Blogs',
            },
            {
                path: '/app/blogs/add',
                icon: <WalletIcon className={submenuIconClasses} />,
                name: 'Add Blog',
            },
        ]
    },

   
]

export default routes


