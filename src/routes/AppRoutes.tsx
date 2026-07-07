import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ArtistRoute } from '../components/common/ArtistRoute'
import { ProtectedRoute } from '../components/common/ProtectedRoute'
import { ProtectedLayout } from '../layouts/ProtectedLayout'
import { PublicLayout } from '../layouts/PublicLayout'

const LandingPage = lazy(() => import('../pages/LandingPage').then((m) => ({ default: m.LandingPage })))
const LoginPage = lazy(() => import('../pages/LoginPage').then((m) => ({ default: m.LoginPage })))
const RegisterPage = lazy(() => import('../pages/RegisterPage').then((m) => ({ default: m.RegisterPage })))

const HomePage = lazy(() => import('../pages/HomePage').then((m) => ({ default: m.HomePage })))
const TrendingSongsPage = lazy(() => import('../pages/TrendingSongsPage').then((m) => ({ default: m.TrendingSongsPage })))
const LatestSongsPage = lazy(() => import('../pages/LatestSongsPage').then((m) => ({ default: m.LatestSongsPage })))
const AlbumsPage = lazy(() => import('../pages/AlbumsPage').then((m) => ({ default: m.AlbumsPage })))
const AlbumDetailsPage = lazy(() => import('../pages/AlbumDetailsPage').then((m) => ({ default: m.AlbumDetailsPage })))
const SongDetailsPage = lazy(() => import('../pages/SongDetailsPage').then((m) => ({ default: m.SongDetailsPage })))
const SearchPage = lazy(() => import('../pages/SearchPage').then((m) => ({ default: m.SearchPage })))

const ArtistProfilePage = lazy(() => import('../pages/ArtistProfilePage').then((m) => ({ default: m.ArtistProfilePage })))
const UserProfilePage = lazy(() => import('../pages/UserProfilePage').then((m) => ({ default: m.UserProfilePage })))

const ArtistDashboardPage = lazy(() => import('../pages/ArtistDashboardPage').then((m) => ({ default: m.ArtistDashboardPage })))
const UploadSongPage = lazy(() => import('../pages/UploadSongPage').then((m) => ({ default: m.UploadSongPage })))
const CreateAlbumPage = lazy(() => import('../pages/CreateAlbumPage').then((m) => ({ default: m.CreateAlbumPage })))
const MySongsPage = lazy(() => import('../pages/MySongsPage').then((m) => ({ default: m.MySongsPage })))
const MyAlbumsPage = lazy(() => import('../pages/MyAlbumsPage').then((m) => ({ default: m.MyAlbumsPage })))

const NotFoundPage = lazy(() => import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

export function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected */}
      <Route element={<ProtectedLayout />}>
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/trending"
          element={
            <ProtectedRoute>
              <TrendingSongsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/latest"
          element={
            <ProtectedRoute>
              <LatestSongsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/albums"
          element={
            <ProtectedRoute>
              <AlbumsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/albums/:albumId"
          element={
            <ProtectedRoute>
              <AlbumDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/songs/:songId"
          element={
            <ProtectedRoute>
              <SongDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <SearchPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/:artistId"
          element={
            <ProtectedRoute>
              <ArtistProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <UserProfilePage />
            </ProtectedRoute>
          }
        />

        {/* Artist-only */}
        <Route
          path="/artist/dashboard"
          element={
            <ProtectedRoute>
              <ArtistRoute>
                <ArtistDashboardPage />
              </ArtistRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/upload-song"
          element={
            <ProtectedRoute>
              <ArtistRoute>
                <UploadSongPage />
              </ArtistRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/create-album"
          element={
            <ProtectedRoute>
              <ArtistRoute>
                <CreateAlbumPage />
              </ArtistRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/my-songs"
          element={
            <ProtectedRoute>
              <ArtistRoute>
                <MySongsPage />
              </ArtistRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/my-albums"
          element={
            <ProtectedRoute>
              <ArtistRoute>
                <MyAlbumsPage />
              </ArtistRoute>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Redirects */}
      <Route path="/artist" element={<Navigate to="/artist/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  )
}

