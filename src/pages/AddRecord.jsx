import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { recordSchema } from '../utils/validation'
import { recordAPI } from '../services/api'
import { showError, showSuccess } from '../utils/toast'
import FormInput from '../components/FormInput'
import LoadingSpinner from '../components/LoadingSpinner'
import { Form, Button, Card } from 'react-bootstrap'

const AddRecord = () => {
  const { userId, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const { id } = useParams()
  const isUpdate = !!id
  const [loading, setLoading] = useState(false)
  const [initialValues, setInitialValues] = useState({
    bpSystolic: '',
    bpDiastolic: '',
    sugarLevel: '',
    weight: '',
    heartRate: '',
    date: '',
    notes: '',
  })

  useEffect(() => {
    if (authLoading || !userId || !isUpdate) return
    const fetchRecord = async () => {
      try {
        const response = await recordAPI.getByUser(userId)
        const record = response.data.find(r => r.id == id)
        if (record) {
          setInitialValues({
            bpSystolic: record.bpSystolic || '',
            bpDiastolic: record.bpDiastolic || '',
            sugarLevel: record.sugarLevel || '',
            weight: record.weight || '',
            heartRate: record.heartRate || '',
            date: record.date || '',
            notes: record.notes || '',
          })
        } else {
          showError('Record not found')
          navigate('/records')
        }
      } catch (error) {
        console.error('Fetch record error:', error)
        showError('Failed to load record')
        navigate('/records')
      }
    }
    fetchRecord()
  }, [id, userId, isUpdate, authLoading, navigate])

  const formik = useFormik({
    initialValues,
    validationSchema: recordSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      if (authLoading || !userId) return
      setLoading(true)
      try {
        const submitValues = {
          bpSystolic: parseInt(values.bpSystolic),
          bpDiastolic: parseInt(values.bpDiastolic),
          sugarLevel: values.sugarLevel ? parseFloat(values.sugarLevel) : null,
          weight: values.weight ? parseFloat(values.weight) : null,
          heartRate: parseInt(values.heartRate),
          date: values.date,
          notes: values.notes || '',
        }
        if (isUpdate) {
          await recordAPI.update(id, submitValues, userId)
          showSuccess('Record updated successfully')
        } else {
          await recordAPI.create(submitValues, userId)
          showSuccess('Record added successfully')
        }
        navigate('/records')
      } catch (error) {
        console.error('Submit record error:', error)
        showError(error.response?.data?.error || (isUpdate ? 'Update failed' : 'Add failed'))
      } finally {
        setLoading(false)
      }
    },
  })

  if (authLoading) return <LoadingSpinner />

  return (
    <div className="container mt-4">
      <h2>{isUpdate ? 'Update Record' : 'Add New Record'}</h2>
      <Card className="mb-4">
        <Card.Body>
          {/* {isUpdate && (
            <Form.Group className="mb-3">
              <Form.Label>Record ID</Form.Label>
              <Form.Control value={id} readOnly className="bg-light" />
            </Form.Group>
          )} */}
          <Form onSubmit={formik.handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>BP Systolic <span className="text-danger">*</span></Form.Label>
              <FormInput field={formik.getFieldProps('bpSystolic')} form={formik} type="number" placeholder="e.g., 120" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>BP Diastolic <span className="text-danger">*</span></Form.Label>
              <FormInput field={formik.getFieldProps('bpDiastolic')} form={formik} type="number" placeholder="e.g., 80" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Sugar Level (mg/dL)</Form.Label>
              <FormInput field={formik.getFieldProps('sugarLevel')} form={formik} type="number" step="0.01" placeholder="e.g., 100.5" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Weight (kg)</Form.Label>
              <FormInput field={formik.getFieldProps('weight')} form={formik} type="number" step="0.01" placeholder="e.g., 70.25" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Heart Rate (bpm) <span className="text-danger">*</span></Form.Label>
              <FormInput field={formik.getFieldProps('heartRate')} form={formik} type="number" placeholder="e.g., 72" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Date <span className="text-danger">*</span></Form.Label>
              <FormInput
                field={formik.getFieldProps('date')}
                form={formik}
                type="date"
                readOnly={isUpdate}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <FormInput field={formik.getFieldProps('notes')} form={formik} as="textarea" rows={3} />
            </Form.Group>
            <Button type="submit" className="w-100" disabled={loading || !formik.isValid}>
              {loading ? <LoadingSpinner /> : (isUpdate ? 'Update Record' : 'Add Record')}
            </Button>
          </Form>
        </Card.Body>
      </Card>
      <Button variant="secondary" onClick={() => navigate('/records')}>
        Back to History
      </Button>
    </div>
  )
}

export default AddRecord