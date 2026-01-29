"use client"

import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
    
      axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/verify`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(response => {
        setUser(response.data.user)
      })
      .catch(() => {
        
        localStorage.removeItem("token")
      })
      .finally(() => {
        setLoading(false)
      })
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    try {
      console.log("Starting login process...")
      console.log("Login data:", { email, password: "***hidden***" })
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`, {
        email,
        password
      })
      
      console.log(" Login successful!")
      console.log(" Response data:", response.data)
      
     
      const responseData = response.data
      
      if (responseData.user) {
        
        const token = responseData.token || `mock_token_${Date.now()}_${responseData.user.id}`
        
        localStorage.setItem("token", token)
        
    
        setUser(responseData.user)
        
        return {
          user: responseData.user,
          token: token,
          message: responseData.message
        }
      } else {
        throw new Error("Invalid response format: missing user data")
      }
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message)
      throw new Error(error.response?.data?.message || "Login failed")
    }
  }

  const register = async (email, password, name) => {
    try {
      console.log(" Starting registration process...")
      console.log(" Registration data:", { email, name, password: "***hidden***" })
      
     
      console.log(" Making request to:", `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/register`)
      
     
      const requestData = {
        name: name,
        email: email,
        password: password,
        confirmPassword: password 
      }
      
      console.log(" Sending data:", { ...requestData, password: "***hidden***", confirmPassword: "***hidden***" })
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/register`, requestData, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000 
      })
      
      console.log(" Registration successful!")
      console.log(" Response data:", response.data)
      console.log(" Response status:", response.status)
      
      
      const responseData = response.data
      
      if (responseData.user) {
        
        const mockToken = `mock_token_${Date.now()}_${responseData.user.id}`
        
       
        localStorage.setItem("token", mockToken)
        
      
        setUser(responseData.user)
        
        return {
          user: responseData.user,
          token: mockToken,
          message: responseData.message
        }
      } else {
        throw new Error("Invalid response format: missing user data")
      }
    } catch (error) {
      console.error("Registration failed!")
      console.error("Error details:", {
        message: error.message,
        code: error.code,
        response: error.response?.data,
        status: error.response?.status,
        statusText: error.response?.statusText,
        url: error.config?.url,
        timeout: error.code === 'ECONNABORTED' ? 'Request timed out' : null
      })
      
      
      if (error.code === 'ECONNREFUSED') {
        throw new Error("Cannot connect to server. Make sure your backend is running on port 5000.")
      } else if (error.code === 'ECONNABORTED') {
        throw new Error("Request timed out. Server might be slow or not responding.")
      } else if (error.response?.status === 400) {
        throw new Error(error.response.data?.message || "Invalid registration data.")
      } else if (error.response?.status === 409) {
        throw new Error("Email already exists. Please use a different email.")
      } else if (error.response?.status === 500) {
        throw new Error("Server error. Please try again later.")
      } else {
        throw new Error(error.response?.data?.message || error.message || "Registration failed")
      }
    }
  }

  const logout = () => {
    
    localStorage.removeItem("token")
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, register, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
