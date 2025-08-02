import { Routes, Route } from 'react-router-dom'
import './App.css'
import { Layout } from './components/layout/Layout'
import { OrderItemListPage } from './pages/orders'
import { OrderItemDetailPage } from './pages/order/[id]'
import { ExamplePage } from './pages/example'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<OrderItemListPage />} />
        <Route path="orders">
          <Route index element={<OrderItemListPage />} />
          <Route path=":orderId" element={<OrderItemDetailPage />} />
        </Route>
        <Route path="example" element={<ExamplePage />} />
      </Route>
    </Routes>
  )
}

export default App
