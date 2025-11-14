import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../hooks/useAuth'
import { recordAPI } from '../services/api'
import { Link } from 'react-router-dom'
import { showError, showSuccess } from '../utils/toast'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'
import { Table, Button } from 'react-bootstrap'
import LoadingSpinner from '../components/LoadingSpinner'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const HealthHistory = () => {
  const { userId, loading: authLoading } = useAuth()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState('')

  const fetchRecords = useCallback(async () => {
    if (authLoading || !userId) {
      setLoading(true)
      return
    }
    try {
      const response = await recordAPI.getByUser(userId)
      setRecords(response.data)
    } catch (error) {
      console.error('Fetch records error:', error)
      showError('Failed to load records')
    } finally {
      setLoading(false)
    }
  }, [userId, authLoading])

  useEffect(() => {
    fetchRecords()
  }, [fetchRecords])

  const filterByDate = async (date) => {
    if (authLoading || !userId) return
    if (!date) {
      fetchRecords()
      return
    }
    try {
      const response = await recordAPI.getByDate(userId, date)
      setRecords(response.data)
    } catch (error) {
      console.error('Filter error:', error)
      showError('Failed to filter records')
    }
  }

  const deleteRecord = async (id) => {
    if (authLoading || !userId) return
    if (!window.confirm('Are you sure?')) return
    try {
      await recordAPI.delete(id, userId)
      showSuccess('Record deleted')
      fetchRecords()
    } catch (error) {
      console.error('Delete error:', error)
      showError('Failed to delete record')
    }
  }

  const handleExport = async (type) => {
    if (authLoading || !userId) return
    try {
      const response = await recordAPI[`export${type}`](userId)
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `health_records.${type.toLowerCase()}`)
      document.body.appendChild(link)
      link.click()
      link.parentNode.removeChild(link)
      window.URL.revokeObjectURL(url)
      showSuccess(`Exported as ${type}`)
    } catch (error) {
      console.error('Export error:', error)
      showError('Export failed')
    }
  }

  const chartData = {
    labels: records.map(r => r.date),
    datasets: [
      {
        label: 'Heart Rate',
        data: records.map(r => r.heartRate),
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
      {
        label: 'Sugar Level',
        data: records.map(r => r.sugarLevel || 0),
        borderColor: 'rgb(255, 99, 132)',
        tension: 0.1,
      },
      {
        label: 'Weight',
        data: records.map(r => r.weight || 0),
        borderColor: 'rgb(153, 102, 255)',
        tension: 0.1,
      },
    ],
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="container mt-4">
      <h2>Health History</h2>
      <div className="mb-3">
        <input
          type="date"
          className="form-control d-inline-block w-auto"
          value={selectedDate}
          onChange={(e) => {
            setSelectedDate(e.target.value)
            filterByDate(e.target.value)
          }}
        />
        <Button onClick={() => { setSelectedDate(''); fetchRecords() }} className="ms-2">Clear Filter</Button>
      </div>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Date</th>
            <th>BP</th>
            <th>Sugar</th>
            <th>Weight</th>
            <th>Heart Rate</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.date}</td>
              <td>{r.bpSystolic}/{r.bpDiastolic}</td>
              <td>{r.sugarLevel || 'N/A'}</td>
              <td>{r.weight || 'N/A'}</td>
              <td>{r.heartRate}</td>
              <td>{r.notes || 'N/A'}</td>
              <td>
                <Button variant="warning" size="sm" as={Link} to={`/records/${r.id}`}>Edit</Button>
                <Button variant="danger" size="sm" className="ms-1" onClick={() => deleteRecord(r.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      {records.length > 0 && (
        <div className="mt-4">
          <h3>Trends Chart</h3>
          <Line data={chartData} options={{ responsive: true }} />
        </div>
      )}
      <div className="mt-3">
        <Button onClick={() => handleExport('Pdf')}>Export PDF</Button>
        <Button onClick={() => handleExport('Csv')} className="ms-2">Export CSV</Button>
      </div>
    </div>
  )
}

export default HealthHistory