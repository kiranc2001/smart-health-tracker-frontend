import { useState } from 'react'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { registerSchema } from '../utils/validation'
import { userAPI } from '../services/api'
import { showError, showSuccess } from '../utils/toast'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'
import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Register = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      setLoading(true)
      try {
        const response = await userAPI.register(values)
        //console.log('Register response.data:', response.data)  // Debug
        login(response.data.id, response.data)  // Fixed: response.data.id, response.data
        showSuccess('Registration successful')
        navigate('/dashboard')
      } catch (error) {
        console.error('Register error:', error)
        showError(error.response?.data?.error || 'Registration failed')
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
              <h2 className="card-title text-center">Register</h2>
              <form onSubmit={formik.handleSubmit}>
                <FormInput field={formik.getFieldProps('name')} form={formik} label="Name" />
                <FormInput field={formik.getFieldProps('email')} form={formik} label="Email" type="email" />
                <FormInput field={formik.getFieldProps('password')} form={formik} label="Password" type="password" />
                <Button type="submit" className="w-100 mb-2" disabled={loading}>
                  {loading ? <LoadingSpinner /> : 'Register'}
                </Button>
              </form>
              <div className="text-center">
                <Link to="/login">Already have an account? Login</Link>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Register