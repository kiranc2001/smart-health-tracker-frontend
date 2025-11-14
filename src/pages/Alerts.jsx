import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../hooks/useAuth'
import { alertAPI } from '../services/api'
import { showError, showSuccess } from '../utils/toast'
import LoadingSpinner from '../components/LoadingSpinner'
import { ListGroup, Button, Badge } from 'react-bootstrap'

const Alerts = () => {
  const { userId, loading: authLoading } = useAuth()
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [generateLoading, setGenerateLoading] = useState(false)
  const [expandedAlerts, setExpandedAlerts] = useState({})  // New: Track expanded messages

  const fetchAlerts = useCallback(async () => {
    if (authLoading || !userId) {
      setLoading(true)
      return
    }
    try {
      const response = await alertAPI.getByUser(userId)
      setAlerts(response.data)
    } catch (error) {
      console.error('Fetch alerts error:', error)
      showError('Failed to load alerts')
    } finally {
      setLoading(false)
    }
  }, [userId, authLoading])

  useEffect(() => {
    fetchAlerts()
  }, [fetchAlerts])

  const toggleExpand = (id) => {
    setExpandedAlerts(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const markRead = async (id) => {
    if (authLoading || !userId) return
    try {
      await alertAPI.markRead(id, userId)
      showSuccess('Alert marked as read')
      fetchAlerts()
    } catch (error) {
      console.error('Mark read error:', error)
      showError('Failed to mark as read')
    }
  }

  const generateNew = async () => {
    if (authLoading || !userId) return
    setGenerateLoading(true)
    try {
      await alertAPI.generate(userId)
      showSuccess('New alerts generated')
      fetchAlerts()
    } catch (error) {
      console.error('Generate error:', error)
      showError('Failed to generate alerts')
    } finally {
      setGenerateLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="container mt-4">
      <h2>Alerts & Suggestions</h2>
      <Button onClick={generateNew} className="mb-3" disabled={generateLoading}>
        {generateLoading ? <LoadingSpinner /> : 'Generate New Alerts'}
      </Button>
      <ListGroup>
        {alerts.map((alert) => {
          const isExpanded = expandedAlerts[alert.id]
          const shortMessage = alert.message.substring(0, 100)
          const displayMessage = isExpanded ? alert.message : shortMessage
          const showExpand = alert.message.length > 100

          return (
            <ListGroup.Item key={alert.id} className={`d-flex justify-content-between align-items-start ${alert.read ? 'text-muted' : ''}`}>
              <div className="ms-2 me-auto flex-grow-1">
                <div className="fw-bold">{displayMessage}</div>
                {showExpand && !isExpanded && <small className="text-muted">... </small>}
                {showExpand && (
                  <Button size="sm" variant="link" className="p-0 ms-2" onClick={() => toggleExpand(alert.id)}>
                    {isExpanded ? 'Read Less' : 'Read More'}
                  </Button>
                )}
                <Badge bg={alert.read ? 'secondary' : 'danger'} className="ms-2">{alert.read ? 'Read' : 'Unread'}</Badge>
              </div>
              {!alert.read && (
                <Button size="sm" onClick={() => markRead(alert.id)}>
                  Mark Read
                </Button>
              )}
            </ListGroup.Item>
          )
        })}
      </ListGroup>
      {alerts.length === 0 && <p>No alerts yet. Add a record to generate suggestions.</p>}
    </div>
  )
}

export default Alerts