import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Brands from './components/Brands/Brands'
import NotFound from './components/NotFound/NotFound'
import Products from './components/Products/Products'
import ProductDetail from './components/ProductDetail/ProductDetail'
import Register from './components/Register/Register'
import Login from './components/Login/Login'
import UserContextProvider from './Context/UserContext'
import ProductedRoutes from './components/ProductedRoutes/ProductedRoutes'
import Cart from './components/Cart/Cart'
import CartContextProvide from './Context/CartContext'
import { Toaster } from 'react-hot-toast'
import CheckOut from './components/CheckOut/CheckOut'
import AllOrders from './components/AllOrders/AllOrders'
import Gategories from './components/Gategories/Gategories'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'brands', element: <ProductedRoutes> <Brands /> </ProductedRoutes> },
      { path: 'products', element: <ProductedRoutes> <Products /> </ProductedRoutes> },
      { path: 'productDetails/:id', element: <ProductedRoutes> <ProductDetail /> </ProductedRoutes> },
      { path: 'signup', element: <Register /> },
      { path: 'signin', element: <Login /> },
      { path: 'cart', element: <ProductedRoutes> <Cart /> </ProductedRoutes> },
      { path: 'checkout/:cartId', element: <ProductedRoutes> <CheckOut /> </ProductedRoutes> },
      { path: 'allorders', element: <ProductedRoutes> <AllOrders /> </ProductedRoutes> },
      { path: 'categories', element: <Gategories />},
      { path: '*', element: <NotFound /> }
    ]
  }
])

function App() {
  return (
    <CartContextProvide>
      <UserContextProvider>
          <RouterProvider router={router} />
          <Toaster/>
      </UserContextProvider>
    </CartContextProvide>
  )
}

export default App