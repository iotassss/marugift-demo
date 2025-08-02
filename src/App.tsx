import { Routes, Route } from 'react-router-dom'
import './App.css'
import { Layout } from './components/layout/Layout'
import { OrderItemListPage } from './pages/orders'
import { OrderItemDetailPage } from './pages/orders/[orderItemId]'
import { ExamplePage } from './pages/example'
import { OrderItemNewPage } from './pages/orders/new'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<OrderItemListPage />} />
        <Route path="orders">
          <Route index element={<OrderItemListPage />} />
          <Route path=":orderItemId" element={<OrderItemDetailPage />} />
          <Route path="new" element={<OrderItemNewPage />} />
        </Route>
        <Route path="example" element={<ExamplePage />} />
      </Route>
    </Routes>
  )
}

export default App
