import { Outlet } from 'react-router-dom'
import { Box, Container } from '@chakra-ui/react'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  return (
    <Box minH="100vh" bg="gray.50">
      <Header />
      <Container maxW="container.xl" flex="1">
        <Outlet />
      </Container>
      <Footer />
    </Box>
  )
}
