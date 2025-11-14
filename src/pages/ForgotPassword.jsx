import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { userAPI } from '../services/api'
import { showError, showSuccess } from '../utils/toast'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'
import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const forgotSchema = Yup.object({
  email: Yup.string().email('Invalid email').required('Email is required'),
})

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const formik = useFormik({
    initialValues: { email: '' },
    validationSchema: forgotSchema,
    onSubmit: async (values) => {
      setLoading(true)
      try {
        await userAPI.forgotPassword(values)
        showSuccess('OTP sent to your email. Check inbox/spam.')
        localStorage.setItem('resetEmail', values.email)
        navigate('/reset-password')
      } catch (error) {
        console.error('Forgot password error:', error)
        showError(error.response?.data?.error || 'Failed to send OTP')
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
              <h2 className="card-title text-center">Forgot Password</h2>
              <p className="text-center text-muted">Enter your email to receive OTP for reset.</p>
              <form onSubmit={formik.handleSubmit}>
                <FormInput field={formik.getFieldProps('email')} form={formik} label="Email" type="email" />
                <Button type="submit" className="w-100 mb-2" disabled={loading}>
                  {loading ? <LoadingSpinner /> : 'Send OTP'}
                </Button>
              </form>
              <div className="text-center">
                <Link to="/login">Back to Login</Link>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword