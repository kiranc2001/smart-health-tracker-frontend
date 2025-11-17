import { useState } from 'react'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { userAPI } from '../services/api'
import { showError, showSuccess } from '../utils/toast'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'
import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const resetSchema = Yup.object({
  otp: Yup.string().length(6, 'OTP must be 6 digits').required('OTP is required'),
  newPassword: Yup.string().min(6, 'Password must be at least 6 chars').required('New password is required'),
})

const ResetPassword = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const email = localStorage.getItem('resetEmail') || ''

  const formik = useFormik({
    initialValues: { otp: '', newPassword: '' },
    validationSchema: resetSchema,
    onSubmit: async (values) => {
      setLoading(true)
      try {
        await userAPI.resetPassword({ ...values, email })
        localStorage.removeItem('resetEmail')
        showSuccess('Password reset successful!')
        setTimeout(() => navigate('/login'), 1500)  // Delay for toast
      } catch (error) {
        console.error('Reset password error:', error)
        showError(error.response?.data?.error || 'Reset failed')
      } finally {
        setLoading(false)
      }
    },
  })

  // Conditional render for no email (no useEffect, no navigate in render)
  if (!email) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <Card>
              <Card.Body>
                <h2 className="card-title text-center">Reset Password</h2>
                <p className="text-center text-danger">No email found. Please request OTP first.</p>
                <Button variant="primary" className="w-100" onClick={() => navigate('/forgot-password')}>
                  Go to Forgot Password
                </Button>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <Card>
            <Card.Body>
              <h2 className="card-title text-center">Reset Password</h2>
              <p className="text-center text-muted">Enter OTP sent to {email} and new password.</p>
              <form onSubmit={formik.handleSubmit}>
                <FormInput field={formik.getFieldProps('otp')} form={formik} label="OTP" type="text" maxLength={6} />
                <FormInput field={formik.getFieldProps('newPassword')} form={formik} label="New Password" type="password" />
                <Button type="submit" className="w-100" disabled={loading}>
                  {loading ? <LoadingSpinner /> : 'Reset Password'}
                </Button>
              </form>
              <div className="text-center mt-3">
                <Link to="/forgot-password">Resend OTP</Link>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword