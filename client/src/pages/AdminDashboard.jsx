import { useState, useEffect, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Input from '../components/Input';
import StatCard from '../components/StatCard';
import { API_BASE_URL } from '../config/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [stats, setStats] = useState({ total: 0, approved: 0, rejected: 0, pending: 0 });
  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    search: '',
  });

  useEffect(() => {
    if (user) {
      fetchRecords();
    }
  }, [user]);

  useEffect(() => {
    filterRecords();
  }, [records, filters]);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/records`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setRecords(data);
        calculateStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch records:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data) => {
    setStats({
      total: data.length,
      approved: data.filter(r => r.status === 'approved').length,
      rejected: data.filter(r => r.status === 'rejected').length,
      pending: data.filter(r => r.status === 'pending').length,
    });
  };

  const filterRecords = () => {
    let filtered = [...records];

    if (filters.status !== 'all') {
      filtered = filtered.filter(r => r.status === filters.status);
    }

    if (filters.type !== 'all') {
      filtered = filtered.filter(r => r.type === filters.type);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(r =>
        r.details.name.toLowerCase().includes(searchLower) ||
        r.details.place.toLowerCase().includes(searchLower) ||
        (r.submittedBy?.hospitalName || '').toLowerCase().includes(searchLower)
      );
    }

    setFilteredRecords(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const handleReview = (record) => {
    setSelectedRecord(record);
    setShowReviewModal(true);
    setRejectionReason('');
  };

  const handleApprove = async (id) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/records/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ status: 'approved' })
      });

      if (res.ok) {
        setShowReviewModal(false);
        setSelectedRecord(null);
        fetchRecords();
      } else {
        alert('Failed to approve record');
      }
    } catch (err) {
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/records/${selectedRecord._id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({
          status: 'rejected',
          rejectionReason: rejectionReason.trim()
        })
      });

      if (res.ok) {
        setShowReviewModal(false);
        setSelectedRecord(null);
        setRejectionReason('');
        fetchRecords();
      } else {
        alert('Failed to reject record');
      }
    } catch (err) {
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="admin-dashboard">
      <Navbar title="Admin Dashboard" user={user} />

      <div className="dashboard-container">
        {/* Statistics Cards */}
        <div className="dashboard-stats">
          <StatCard
            title="Total Records"
            value={stats.total}
            color="primary"
          />
          <StatCard
            title="Pending Review"
            value={stats.pending}
            color="warning"
          />
          <StatCard
            title="Approved"
            value={stats.approved}
            color="success"
          />
          <StatCard
            title="Rejected"
            value={stats.rejected}
            color="danger"
          />
        </div>

        {/* Filters */}
        <Card className="filters-card">
          <div className="filters-grid">
            <Input
              label="Search"
              type="text"
              placeholder="Search by name, place, or hospital..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              fullWidth
            />
            <Input
              label="Status"
              type="select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              fullWidth
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </Input>
            <Input
              label="Type"
              type="select"
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              fullWidth
            >
              <option value="all">All Types</option>
              <option value="birth">Birth</option>
              <option value="death">Death</option>
            </Input>
          </div>
        </Card>

        {/* Records Table */}
        <Card className="dashboard-table-card">
          <div className="table-header">
            <h2>Submissions ({filteredRecords.length})</h2>
          </div>

          {loading && records.length === 0 ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading records...</p>
            </div>
          ) : filteredRecords.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p>No records found</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="records-table">
                <thead>
                  <tr>
                    <th>Hospital</th>
                    <th>Type</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Place</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map(rec => (
                    <tr key={rec._id} className="fade-in">
                      <td>
                        <div className="hospital-info">
                          <span className="hospital-icon">🏥</span>
                          <span>{rec.submittedBy?.hospitalName || rec.submittedBy?.username || 'Unknown'}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`type-badge type-${rec.type}`}>
                          {rec.type === 'birth' ? '👶 Birth' : '💀 Death'}
                        </span>
                      </td>
                      <td className="name-cell">{rec.details.name}</td>
                      <td>{new Date(rec.details.date).toLocaleDateString()}</td>
                      <td>{rec.details.place}</td>
                      <td><StatusBadge status={rec.status} /></td>
                      <td>{new Date(rec.createdAt || Date.now()).toLocaleDateString()}</td>
                      <td>
                        <div className="table-actions">
                          <Button
                            variant="ghost"
                            size="small"
                            onClick={() => handleReview(rec)}
                          >
                            {rec.status === 'pending' ? 'Review' : 'View'}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => {
          setShowReviewModal(false);
          setSelectedRecord(null);
          setRejectionReason('');
        }}
        title={selectedRecord ? `Review ${selectedRecord.type === 'birth' ? 'Birth' : 'Death'} Registration` : ''}
        size="large"
      >
        {selectedRecord && (
          <div className="review-content">
            <div className="record-details">
              <div className="detail-section">
                <h3>Hospital Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Hospital:</label>
                    <span>{selectedRecord.submittedBy?.hospitalName || selectedRecord.submittedBy?.username || 'Unknown'}</span>
                  </div>
                  <div className="detail-item">
                    <label>Submitted By:</label>
                    <span>{selectedRecord.submittedBy?.username || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <label>Submitted On:</label>
                    <span>{new Date(selectedRecord.createdAt || Date.now()).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>Registration Details</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Type:</label>
                    <span>{selectedRecord.type === 'birth' ? 'Birth Registration' : 'Death Registration'}</span>
                  </div>
                  <div className="detail-item">
                    <label>Full Name:</label>
                    <span>{selectedRecord.details.name}</span>
                  </div>
                  <div className="detail-item">
                    <label>Date:</label>
                    <span>{new Date(selectedRecord.details.date).toLocaleDateString()}</span>
                  </div>
                  {selectedRecord.details.timeOfDeath && (
                    <div className="detail-item">
                      <label>Time of Death:</label>
                      <span>{selectedRecord.details.timeOfDeath}</span>
                    </div>
                  )}
                  <div className="detail-item">
                    <label>Place:</label>
                    <span>{selectedRecord.details.place}</span>
                  </div>
                  {selectedRecord.details.causeOfDeath && (
                    <div className="detail-item full-width">
                      <label>Cause of Death:</label>
                      <span>{selectedRecord.details.causeOfDeath}</span>
                    </div>
                  )}
                </div>
              </div>

              {(selectedRecord.details.fatherName || selectedRecord.details.motherName) && (
                <div className="detail-section">
                  <h3>Parents Information</h3>
                  <div className="detail-grid">
                    {selectedRecord.details.fatherName && (
                      <div className="detail-item">
                        <label>Father's Name:</label>
                        <span>{selectedRecord.details.fatherName}</span>
                      </div>
                    )}
                    {selectedRecord.details.motherName && (
                      <div className="detail-item">
                        <label>Mother's Name:</label>
                        <span>{selectedRecord.details.motherName}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedRecord.details.address && (
                <div className="detail-section">
                  <h3>Address</h3>
                  <p>{selectedRecord.details.address}</p>
                </div>
              )}

              <div className="detail-section">
                <h3>Status Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Current Status:</label>
                    <StatusBadge status={selectedRecord.status} />
                  </div>
                  {selectedRecord.rejectionReason && (
                    <div className="detail-item full-width">
                      <label>Rejection Reason:</label>
                      <span className="rejection-reason">{selectedRecord.rejectionReason}</span>
                    </div>
                  )}
                </div>
              </div>

              {selectedRecord.status === 'pending' && (
                <div className="review-actions">
                  <Input
                    label="Rejection Reason (if rejecting)"
                    type="textarea"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Enter reason for rejection if the information is incorrect or incomplete..."
                    fullWidth
                  />
                  <div className="action-buttons">
                    <Button
                      variant="danger"
                      onClick={handleReject}
                      disabled={!rejectionReason.trim() || loading}
                      loading={loading}
                    >
                      Reject
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() => handleApprove(selectedRecord._id)}
                      loading={loading}
                    >
                      Approve
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminDashboard;

