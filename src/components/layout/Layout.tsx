import { Outlet } from 'react-router-dom'
import { Box, Container } from '@chakra-ui/react'
import { Header } from './Header'
import { Footer } from './Footer'
import { PageHeading } from './PageHeading'

export function Layout() {
  return (
    <Box minH="100vh" bg="gray.50">
      <Header />
      <Container maxW="6xl" flex="1">
        <PageHeading />
        <Outlet />
      </Container>
      <Footer />
    </Box>
  )
}
