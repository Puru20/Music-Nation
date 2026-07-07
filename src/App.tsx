import { Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AlbumProvider } from './contexts/AlbumContext'
import { AuthProvider } from './contexts/AuthContext'
import { PlayerProvider } from './contexts/PlayerContext'
import { SongProvider } from './contexts/SongContext'
import { ToastProvider } from './contexts/ToastContext'
import { Toasts } from './components/Toast'
import { AppRoutes } from './routes/AppRoutes'

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <SongProvider>
          <AlbumProvider>
            <PlayerProvider>
              <BrowserRouter>
                <Suspense fallback={null}>
                  <AppRoutes />
                  <Toasts />
                </Suspense>
              </BrowserRouter>
            </PlayerProvider>
          </AlbumProvider>
        </SongProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
