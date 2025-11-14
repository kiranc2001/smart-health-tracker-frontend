import { Spinner } from 'react-bootstrap'

const LoadingSpinner = () => (
  <div className="d-flex justify-content-center">
    <Spinner animation="border" role="status" size="sm">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  </div>
)

export default LoadingSpinner