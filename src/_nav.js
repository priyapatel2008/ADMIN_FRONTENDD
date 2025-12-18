import CIcon from '@coreui/icons-react'
import {
  cilDescription,
  cilPuzzle,
  cilSpeedometer,
  cilStar,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
   
  },
  {
    component: CNavTitle,
    name: 'Components',
  },
  {
    component: CNavGroup,
    name: 'Category',
    to: '/category',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add',
        to: '/addcategory/add',
      },
      {
        component: CNavItem,
        name: 'View',
        to: '/viewcategory/view',
      }
      
    ],
  },
    {
    component: CNavGroup,
    name: 'SubCategory',
    to: '/subcategory',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add',
        to: '/addsubcategory/addsub',
      },
        {
        component: CNavItem,
        name: 'View',
        to: '/viewsubcategory/viewsub',
      },
      
    ],
  },
     {
    component: CNavGroup,
    name: 'Product',
    to: '/product',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Add',
        to: '/add/addproduct',
      },
      {
        component: CNavItem,
        name: 'View',
        to: '/view/viewproduct',
      },
      
    ],
  },
]

export default _nav
