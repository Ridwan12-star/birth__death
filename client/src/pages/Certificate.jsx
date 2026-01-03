import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { API_BASE_URL } from '../config/api';
import './Certificate.css';

const Certificate = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecord = async () => {
      if (!user) {
        navigate('/login');
        return;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/records`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });

        if (res.ok) {
          const data = await res.json();
          const found = data.find(r => r._id === id);

          if (found && found.status === 'approved') {
            setRecord(found);
          } else {
            alert('Certificate not found or not approved');
            navigate(user.role === 'admin' ? '/admin' : '/dashboard');
          }
        }
      } catch (err) {
        console.error('Failed to fetch record:', err);
        alert('Failed to load certificate');
        navigate(user.role === 'admin' ? '/admin' : '/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchRecord();
  }, [id, user, navigate]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="certificate-loading">
        <div className="spinner" style={{ width: '48px', height: '48px' }}></div>
        <p>Loading certificate...</p>
      </div>
    );
  }

  if (!record) {
    return null;
  }

  const registrationNumber = record._id.slice(-8).toUpperCase();
  const approvalDate = new Date(record.updatedAt || record.createdAt || Date.now());

  return (
    <div className="certificate-page">
      <div className="certificate-actions">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Back
        </Button>
        <div className="action-buttons">
          <Button variant="outline" onClick={handleDownload}>
            📥 Download PDF
          </Button>
          <Button variant="primary" onClick={handlePrint}>
            🖨️ Print
          </Button>
        </div>
      </div>

      <div className="certificate-container">
        <div className="certificate">
          {/* Header */}
          <div className="certificate-header">
            <div className="certificate-seal">🏛️</div>
            <h1 className="certificate-title">
              OFFICIAL CERTIFICATE OF {record.type.toUpperCase()} REGISTRATION
            </h1>
            <div className="certificate-subtitle">
              Government Registration Authority
            </div>
          </div>

          {/* Body */}
          <div className="certificate-body">
            <p className="certificate-intro">
              This is to certify that the following information has been officially recorded
              in the National {record.type === 'birth' ? 'Birth' : 'Death'} Registry.
            </p>

            <div className="certificate-content">
              <div className="certificate-section">
                <h2 className="section-title">Registration Information</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Registration Number:</span>
                    <span className="info-value registration-number">{registrationNumber}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Type of Registration:</span>
                    <span className="info-value">{record.type === 'birth' ? 'Birth' : 'Death'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Date of Registration:</span>
                    <span className="info-value">{approvalDate.toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                  </div>
                </div>
              </div>

              <div className="certificate-section">
                <h2 className="section-title">
                  {record.type === 'birth' ? 'Birth' : 'Deceased'} Information
                </h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Full Name:</span>
                    <span className="info-value highlight">{record.details.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {record.type === 'birth' ? 'Date of Birth' : 'Date of Death'}:
                    </span>
                    <span className="info-value">
                      {new Date(record.details.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  {record.details.timeOfDeath && (
                    <div className="info-item">
                      <span className="info-label">Time of Death:</span>
                      <span className="info-value">{record.details.timeOfDeath}</span>
                    </div>
                  )}
                  <div className="info-item">
                    <span className="info-label">Place:</span>
                    <span className="info-value">{record.details.place}</span>
                  </div>
                  {record.details.causeOfDeath && (
                    <div className="info-item full-width">
                      <span className="info-label">Cause of Death:</span>
                      <span className="info-value">{record.details.causeOfDeath}</span>
                    </div>
                  )}
                </div>
              </div>

              {(record.details.fatherName || record.details.motherName) && (
                <div className="certificate-section">
                  <h2 className="section-title">Parents Information</h2>
                  <div className="info-grid">
                    {record.details.fatherName && (
                      <div className="info-item">
                        <span className="info-label">Father's Name:</span>
                        <span className="info-value">{record.details.fatherName}</span>
                      </div>
                    )}
                    {record.details.motherName && (
                      <div className="info-item">
                        <span className="info-label">Mother's Name:</span>
                        <span className="info-value">{record.details.motherName}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {record.details.address && (
                <div className="certificate-section">
                  <h2 className="section-title">Address</h2>
                  <p className="address-text">{record.details.address}</p>
                </div>
              )}

              <div className="certificate-section">
                <h2 className="section-title">Hospital Information</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Registered by:</span>
                    <span className="info-value">{record.submittedBy?.hospitalName || 'Hospital Authority'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="certificate-footer">
            <div className="signature-section">
              <div className="signature-box">
                {record.status === 'approved' && (
                  <div className="signature-text">Approved</div>
                )}
                <div className="signature-line"></div>
                <p className="signature-label">Authorized Signatory</p>
                <p className="signature-title">Registration Authority</p>
              </div>
              <div className="signature-box">
                <div className="signature-line"></div>
                <p className="signature-label">Date of Issue</p>
                <p className="signature-date">{approvalDate.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</p>
              </div>
            </div>
            <div className="certificate-footer-note">
              <p>This is an official document. Unauthorized reproduction is prohibited.</p>
              <p>Verify authenticity at: www.registration-authority.gov</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;

