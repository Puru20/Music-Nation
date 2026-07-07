import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Loader } from '../Loader'

export function ArtistRoute({ children }: { children: React.ReactElement }) {
  const { role, loading } = useAuth()
  if (loading) return <Loader label="Checking artist access..." />
  if (role !== 'Artist') return <Navigate to="/home" replace />
  return children
}

