import { Route, Routes } from 'react-router'
import { RootLayout } from '@/components/layouts/root-layout'
import { Home } from '@/pages/home'
import { NotFound } from '@/pages/not-found'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
