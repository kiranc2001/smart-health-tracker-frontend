import { useState, useEffect } from 'react'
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
  const [resetSuccess, setResetSuccess] = useState(false)  // New flag to block effect after success
  const [showForm, setShowForm] = useState(false)
  const email = localStorage.getItem('resetEmail') || ''

  // Hook top-level
  const formik = useFormik({
    initialValues: { otp: '', newPassword: '' },
    validationSchema: resetSchema,
    onSubmit: async (values) => {
      setLoading(true)
      try {
        await userAPI.resetPassword({ ...values, email })
        localStorage.removeItem('resetEmail')  // Clear immediately
        setResetSuccess(true)  // Flag success
        showSuccess('Password reset successful!')
        navigate('/login')
      } catch (error) {
        console.error('Reset password error:', error)
        showError(error.response?.data?.error || 'Reset failed')
      } finally {
        setLoading(false)
      }
    },
  })

  // Effect for email check (blocked after success)
  useEffect(() => {
    if (resetSuccess) return  // Block re-run after success
    if (!email) {
      showError('No email found. Please request OTP first.')
      navigate('/forgot-password')
    } else {
      setShowForm(true)
    }
  }, [email, navigate, resetSuccess])  // Add resetSuccess dep

  // Render spinner until ready
  if (!showForm) return <LoadingSpinner />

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