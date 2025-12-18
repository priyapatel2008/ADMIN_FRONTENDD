import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Accordion = React.lazy(() => import('./views/base/accordion/Accordion'))
const Cards = React.lazy(() => import('./views/base/cards/Cards'))
const addcategory = React.lazy(() => import('./views/category/Add'))
const viewcategory = React.lazy(() => import('./views/category/View'))
const addsubcategory = React.lazy(() => import('./views/subcategory/AddSub'))
const viewsubcategory = React.lazy(() => import('./views/subcategory/ViewSub'))
const addproduct = React.lazy(() => import('./views/products/AddProduct'))
const viewproduct = React.lazy(() => import('./views/products/ViewProduct'))
const login = React.lazy(() => import('./views/pages/login/Login')) 
const profile = React.lazy(() => import('./views/pages/profile/Profile'))

const routes = [
 { path: '/login', name: 'Login', element: login },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },  
  { path: '/addcategory/add', name: 'Category', element: addcategory },
  { path: '/addcategory/add/:id', name: 'Category', element: addcategory },
  { path: '/viewcategory/view', name: 'Category', element: viewcategory },
  { path: '/addsubcategory/addsub', name: 'SubCategory', element: addsubcategory },
  { path: '/addsubcategory/addsub/:id', name: 'SubCategory', element: addsubcategory },
  { path: '/viewsubcategory/viewsub', name: 'SubCategory', element: viewsubcategory },
  { path: '/add/addproduct', name: 'Product', element: addproduct },
  { path: '/add/addproduct/:id', name: 'Product', element: addproduct },
  { path: '/view/viewproduct', name: 'Product', element: viewproduct },
  { path: '/login', name: 'Login', element: login },
  { path: '/profile', name: 'Profile', element: profile }
]

export default routes