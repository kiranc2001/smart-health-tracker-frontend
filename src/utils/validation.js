import * as Yup from 'yup'

export const registerSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 chars').required('Password is required'),
})

export const loginSchema = Yup.object({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required'),
})

export const recordSchema = Yup.object({
  bpSystolic: Yup.number().required('BP Systolic required').positive('Must be positive'),
  bpDiastolic: Yup.number().required('BP Diastolic required').positive('Must be positive'),
  sugarLevel: Yup.number().min(0, 'Sugar level must be positive').nullable(),
  weight: Yup.number().min(0, 'Weight must be positive').nullable(),
  heartRate: Yup.number().required('Heart Rate required').positive('Must be positive'),
  date: Yup.date().required('Date required').nullable(),
  notes: Yup.string(),
})

export const forgotSchema = Yup.object({
  email: Yup.string().email('Invalid email').required('Email is required'),
})

export const resetSchema = Yup.object({
  otp: Yup.string().length(6, 'OTP must be 6 digits').required('OTP is required'),
  newPassword: Yup.string().min(6, 'Password must be at least 6 chars').required('New password is required'),
})