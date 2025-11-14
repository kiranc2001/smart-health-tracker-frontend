import { useAuth } from '../hooks/useAuth'
import LoadingSpinner from '../components/LoadingSpinner'
import { Card } from 'react-bootstrap'

const Profile = () => {
  const { user, loading: authLoading } = useAuth()

  if (authLoading || !user) return <LoadingSpinner />

  return (
    <div className="container mt-4">
      <h2>Profile</h2>
      <Card>
        <Card.Body>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Member Since:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Profile