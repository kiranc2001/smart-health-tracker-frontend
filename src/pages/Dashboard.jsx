import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { recordAPI } from '../services/api'
import { showError } from '../utils/toast'
import { Link } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner'
import { Card, Row, Col, Button } from 'react-bootstrap'

const Dashboard = () => {
  const { userId, user, loading: authLoading } = useAuth()
  const [latestRecord, setLatestRecord] = useState(null)
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (authLoading || !userId) {
      setLoading(true)  // Show spinner until ready
      return  // Exit early—no fetch
    }
    const fetchLatest = async () => {
      try {
        const response = await recordAPI.getByUser(userId)
        setRecords(response.data)
        const sorted = response.data.sort((a, b) => new Date(b.date) - new Date(a.date))
        setLatestRecord(sorted[0] || null)
      } catch (error) {
        console.error('Dashboard fetch error:', error)
        showError('Failed to load dashboard')
      } finally {
        setLoading(false)
      }
    }
    fetchLatest()
  }, [userId, authLoading])  // Deps ensure re-run when ready

  const calculateAverage = (data, field) => {
    if (!data.length) return 'N/A'
    const sum = data.reduce((acc, r) => acc + (r[field] || 0), 0)
    return Math.round(sum / data.length)
  }

  if (authLoading || loading) return <LoadingSpinner />

  return (
    <div className="container mt-4">
      <h2>Welcome, {user?.name}!</h2>
      <Row>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Latest BP</Card.Title>
              <Card.Text>{latestRecord?.bpSystolic}/{latestRecord?.bpDiastolic || 'N/A'} mmHg</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Latest Sugar</Card.Title>
              <Card.Text>{latestRecord?.sugarLevel || 'N/A'} mg/dL</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Latest Heart Rate</Card.Title>
              <Card.Text>{latestRecord?.heartRate || 'N/A'} bpm</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Latest Weight</Card.Title>
              <Card.Text>{latestRecord?.weight || 'N/A'} kg</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={8}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Quick Stats</Card.Title>
              <Card.Text>Total Records: {records.length}</Card.Text>
              <Card.Text>Average Heart Rate: {calculateAverage(records, 'heartRate')}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <div className="text-center">
        <Button as={Link} to="/records/add" className="btn btn-primary">Add New Record</Button>
      </div>
    </div>
  )
}

export default Dashboard