import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import StatCard from '../components/StatCard';
import { API_BASE_URL } from '../config/api';
import './HospitalDashboard.css';

const HospitalDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [stats, setStats] = useState({ total: 0, approved: 0, rejected: 0, pending: 0 });
  const [formData, setFormData] = useState({
    type: 'birth',
    name: '',
    date: '',
    place: '',
    fatherName: '',
    motherName: '',
    address: '',
    causeOfDeath: '',
    timeOfDeath: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      fetchRecords();
    }
  }, [user]);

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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.place.trim()) newErrors.place = 'Place is required';

    if (formData.type === 'death' && !formData.causeOfDeath.trim()) {
      newErrors.causeOfDeath = 'Cause of death is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/records`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({
          type: formData.type,
          details: {
            name: formData.name,
            date: formData.date,
            place: formData.place,
            fatherName: formData.fatherName,
            motherName: formData.motherName,
            address: formData.address,
            ...(formData.type === 'death' && {
              causeOfDeath: formData.causeOfDeath,
              timeOfDeath: formData.timeOfDeath,
            }),
          }
        })
      });

      if (res.ok) {
        setShowForm(false);
        resetForm();
        fetchRecords();
      } else {
        const data = await res.json();
        alert(data.error || 'Error submitting record');
      }
    } catch (err) {
      alert('Failed to submit record. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'birth',
      name: '',
      date: '',
      place: '',
      fatherName: '',
      motherName: '',
      address: '',
      causeOfDeath: '',
      timeOfDeath: '',
    });
    setErrors({});
  };

  const handleViewDetails = (record) => {
    setSelectedRecord(record);
  };

  const handleCloseModal = () => {
    setSelectedRecord(null);
  };

  const handleViewCertificate = (id) => {
    window.open(`/certificate/${id}`, '_blank');
  };

  if (!user) return null;

  return (
    <div className="hospital-dashboard">
      <Navbar title="Hospital Dashboard" user={user} />

      <div className="dashboard-container">
        {/* Statistics Cards */}
        <div className="dashboard-stats">
          <StatCard
            title="Total Records"
            value={stats.total}
            color="primary"
          />
          <StatCard
            title="Approved"
            value={stats.approved}
            color="success"
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            color="warning"
          />
          <StatCard
            title="Rejected"
            value={stats.rejected}
            color="danger"
          />
        </div>

        {/* Action Button */}
        <div className="dashboard-actions">
          <Button
            variant="primary"
            size="large"
            onClick={() => setShowForm(true)}
          >
            + New Registration
          </Button>
        </div>

        {/* Records Table */}
        <Card className="dashboard-table-card">
          <div className="table-header">
            <h2>Your Submissions</h2>
          </div>

          {loading && records.length === 0 ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading records...</p>
            </div>
          ) : records.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p>No records submitted yet</p>
              <Button variant="primary" onClick={() => setShowForm(true)}>
                Submit Your First Record
              </Button>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="records-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Place</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map(rec => (
                    <tr key={rec._id} className="fade-in">
                      <td>
                        <span className={`type-badge type-${rec.type}`}>
                          {rec.type === 'birth' ? '👶 Birth' : '💀 Death'}
                        </span>
                      </td>
                      <td>{rec.details.name}</td>
                      <td>{new Date(rec.details.date).toLocaleDateString()}</td>
                      <td>{rec.details.place}</td>
                      <td><StatusBadge status={rec.status} /></td>
                      <td>
                        <div className="table-actions">
                          <Button
                            variant="ghost"
                            size="small"
                            onClick={() => handleViewDetails(rec)}
                          >
                            View
                          </Button>
                          {rec.status === 'approved' && (
                            <Button
                              variant="secondary"
                              size="small"
                              onClick={() => handleViewCertificate(rec._id)}
                            >
                              Certificate
                            </Button>
                          )}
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

      {/* New Registration Modal */}
      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          resetForm();
        }}
        title="New Registration"
        size="large"
      >
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-section">
            <Input
              label="Registration Type"
              name="type"
              type="select"
              value={formData.type}
              onChange={handleChange}
              required
              fullWidth
            >
              <option value="birth">Birth Registration</option>
              <option value="death">Death Registration</option>
            </Input>
          </div>

          <div className="form-row">
            <Input
              label="Full Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              required
              fullWidth
              placeholder="Enter full name"
            />
            <Input
              label={formData.type === 'birth' ? 'Date of Birth' : 'Date of Death'}
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              error={errors.date}
              required
              fullWidth
            />
          </div>

          <div className="form-row">
            <Input
              label="Place"
              name="place"
              type="text"
              value={formData.place}
              onChange={handleChange}
              error={errors.place}
              required
              fullWidth
              placeholder="Enter place"
            />
            {formData.type === 'death' && (
              <Input
                label="Time of Death"
                name="timeOfDeath"
                type="time"
                value={formData.timeOfDeath}
                onChange={handleChange}
                fullWidth
              />
            )}
          </div>

          {formData.type === 'death' && (
            <div className="form-section">
              <Input
                label="Cause of Death"
                name="causeOfDeath"
                type="text"
                value={formData.causeOfDeath}
                onChange={handleChange}
                error={errors.causeOfDeath}
                required
                fullWidth
                placeholder="Enter cause of death"
              />
            </div>
          )}

          <div className="form-row">
            <Input
              label="Father's Name"
              name="fatherName"
              type="text"
              value={formData.fatherName}
              onChange={handleChange}
              fullWidth
              placeholder="Enter father's name"
            />
            <Input
              label="Mother's Name"
              name="motherName"
              type="text"
              value={formData.motherName}
              onChange={handleChange}
              fullWidth
              placeholder="Enter mother's name"
            />
          </div>

          <div className="form-section">
            <Input
              label="Address"
              name="address"
              type="textarea"
              value={formData.address}
              onChange={handleChange}
              fullWidth
              placeholder="Enter full address"
            />
          </div>

          <div className="modal-footer">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={loading}
            >
              Submit Record
            </Button>
          </div>
        </form>
      </Modal>

      {/* Record Details Modal */}
      <Modal
        isOpen={!!selectedRecord}
        onClose={handleCloseModal}
        title="Record Details"
        size="medium"
      >
        {selectedRecord && (
          <div className="record-details">
            <div className="detail-section">
              <h3>Basic Information</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Type:</label>
                  <span>{selectedRecord.type === 'birth' ? 'Birth' : 'Death'}</span>
                </div>
                <div className="detail-item">
                  <label>Name:</label>
                  <span>{selectedRecord.details.name}</span>
                </div>
                <div className="detail-item">
                  <label>Date:</label>
                  <span>{new Date(selectedRecord.details.date).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <label>Place:</label>
                  <span>{selectedRecord.details.place}</span>
                </div>
                {selectedRecord.details.timeOfDeath && (
                  <div className="detail-item">
                    <label>Time of Death:</label>
                    <span>{selectedRecord.details.timeOfDeath}</span>
                  </div>
                )}
                {selectedRecord.details.causeOfDeath && (
                  <div className="detail-item">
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
                  <label>Status:</label>
                  <StatusBadge status={selectedRecord.status} />
                </div>
                {selectedRecord.rejectionReason && (
                  <div className="detail-item full-width">
                    <label>Rejection Reason:</label>
                    <span className="rejection-reason">{selectedRecord.rejectionReason}</span>
                  </div>
                )}
                <div className="detail-item">
                  <label>Submitted:</label>
                  <span>{new Date(selectedRecord.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {selectedRecord.status === 'approved' && (
              <div className="detail-actions">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    handleViewCertificate(selectedRecord._id);
                    handleCloseModal();
                  }}
                >
                  View Certificate
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default HospitalDashboard;

