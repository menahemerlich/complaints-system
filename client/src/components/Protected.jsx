import React from 'react'
import { useContext } from 'react'
import { UseProvider } from './ProviderContext'
import { Navigate } from 'react-router-dom'

function Protected({children}) {
    const {connected} = useContext(UseProvider)    
    if (!connected) return <Navigate to="/admin/login" replace/>
  return (
    children
  )
}

export default Protected
