import { Outlet } from 'react-router'
import { Header } from '@/components/features/header'
import './styles.css'

export function RootLayout() {
  return (
    <div className="root-layout">
      <Header />
      <main className="root-layout-main">
        <Outlet />
      </main>
    </div>
  )
}
