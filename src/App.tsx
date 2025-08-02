import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button, HStack } from '@chakra-ui/react'

function App() {
  return (
    <Routes>
      <Route index element={<>注文商品一覧</>} />
      <Route path="/order/:orderId" element={<>注文商品詳細</>} />
      <Route path="/example" element={<>お手本</>} />
    </Routes>
  )
}

export default App
