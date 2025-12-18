import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilUser, cilLockLocked } from '@coreui/icons'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Slide, toast } from 'react-toastify'

const Login = () => {
  const [email, setEmail] = useState('')        // ✅ FIXED
  const [password, setPassword] = useState('') // ✅ FIXED
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault() // ✅ STOP FORM REFRESH

    if (!email || !password) {
      toast.error('Email & Password required')
      return
    }

    try {
      // LOGIN
      const loginRes = await axios.post(
        'https://api.escuelajs.co/api/v1/auth/login',
        {
          email: email.trim(),
          password,
        }
      )

      const token = loginRes.data.access_token
      localStorage.setItem('token', token)

      // PROFILE
      const profileRes = await axios.get(
        'https://api.escuelajs.co/api/v1/auth/profile',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      localStorage.setItem('user', JSON.stringify(profileRes.data))

      toast.success('Login Successful', {
        autoClose: 2000,
        transition: Slide,
      })

      setTimeout(() => {
        navigate('/dashboard')
      }, 2000)
    } catch (err) {
      toast.error('Invalid Email or Password')
    }
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  {/* ✅ FIXED */}
                  <CForm onSubmit={handleSubmit}>
                    <h1>Login</h1>
                    <p className="text-body-secondary">Sign In to your account</p>

                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </CInputGroup>

                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </CInputGroup>

                    <CRow>
                      <CCol xs={6}>
                        {/* ✅ FIXED */}
                        <CButton type="submit" color="primary" className="px-4">
                          Login
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>

              <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <h2>Sign up</h2>
                  <p>Lorem ipsum dolor sit amet.</p>
                  <Link to="/profile">
                    <CButton color="primary" className="mt-3">
                      Get Profile
                    </CButton>
                  </Link>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
