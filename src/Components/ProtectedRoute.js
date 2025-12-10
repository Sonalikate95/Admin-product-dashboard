import React, { Component } from 'react'
import UseAuth from '../hooks/UseAuth'

function ProtectedRoute() {
    const isAuthenticated = UseAuth()
 return isAuthenticated ? <Component></Component>:"You are not Autheticated "
}

export default ProtectedRoute
