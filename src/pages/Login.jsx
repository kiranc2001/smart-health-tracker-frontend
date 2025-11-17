import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { loginSchema } from '../utils/validation'
import { userAPI } from '../services/api'
import { showError, showSuccess } from '../utils/toast'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'
import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setLoading(true)
      try {
        const response = await userAPI.login(values)
        //console.log('Login response.data:', response.data)  // Debug: {id: 2, ...}
        login(response.data.id, response.data)  // Fixed: response.data.id, response.data
        showSuccess('Login successful')
        navigate('/dashboard')
      } catch (error) {
        console.error('Login error:', error)
        showError(error.response?.data?.error || 'Login failed')
      } finally {
        setLoading(false)
      }
    },
  })

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <Card>
            <Card.Body>
              <h2 className="card-title text-center">Login</h2>
              <form onSubmit={formik.handleSubmit}>
                <FormInput
                  field={formik.getFieldProps('email')}
                  form={formik}
                  label="Email"
                  type="email"
                />
                <FormInput
                  field={formik.getFieldProps('password')}
                  form={formik}
                  label="Password"
                  type="password"
                />
                <Button type="submit" className="w-100 mb-2" disabled={loading}>
                  {loading ? <LoadingSpinner /> : 'Login'}
                </Button>
              </form>
              <div className="text-center">
                <Link to="/register">Don't have an account? Register</Link>
                <br />
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Login