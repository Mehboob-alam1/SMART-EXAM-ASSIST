import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, AlertCircle, Image, Mic, Send } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { getComplaint, updateComplaintStatus } from '../firebase/firestore';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';

export const ViewComplaint = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [adminReply, setAdminReply] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadComplaint();
  }, [id]);

  const loadComplaint = async () => {
    try {
      const data = await getComplaint(id);
      setComplaint(data);
      if (data && isAdmin) {
        setNewStatus(data.status);
      }
    } catch (err) {
      setError('Error loading complaint');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!isAdmin) return;
    
    setUpdating(true);
    setError('');

    try {
      await updateComplaintStatus(id, newStatus, adminReply || null);
      await loadComplaint();
      setAdminReply('');
    } catch (err) {
      setError(err.message || 'Error updating complaint');
    } finally {
      setUpdating(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      inReview: 'bg-blue-100 text-blue-800',
      resolved: 'bg-green-100 text-green-800'
    };

    const icons = {
      pending: Clock,
      inReview: AlertCircle,
      resolved: CheckCircle
    };

    const labels = {
      pending: 'Pending',
      inReview: 'In Review',
      resolved: 'Resolved'
    };

    const Icon = icons[status] || Clock;
    return (
      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-semibold ${styles[status] || styles.pending}`}>
        <Icon className="h-4 w-4" />
        <span>{labels[status] || status}</span>
      </span>
    );
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  if (!complaint) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-gray-500">Complaint not found</p>
          <Link to={isAdmin ? "/admin-dashboard" : "/dashboard"} className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
            Back to dashboard
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Link
          to={isAdmin ? "/admin-dashboard" : "/dashboard"}
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to dashboard</span>
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{complaint.examName}</h1>
                <p className="text-sm text-gray-600 mt-1">
                  {format(new Date(complaint.timestamp), "MMMM dd, yyyy, HH:mm", { locale: enUS })}
                </p>
              </div>
              {getStatusBadge(complaint.status)}
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <div>
              <h2 className="text-sm font-medium text-gray-500 mb-1">Student</h2>
              <p className="text-lg text-gray-900">{complaint.studentRegNo}</p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-gray-500 mb-1">Issue Type</h2>
              <p className="text-lg text-gray-900">{complaint.issueType}</p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-gray-500 mb-2">Description</h2>
              <p className="text-gray-900 whitespace-pre-wrap">{complaint.description}</p>
            </div>

            {/* Screenshot */}
            {complaint.screenshotURL && (
              <div>
                <h2 className="text-sm font-medium text-gray-500 mb-2 flex items-center space-x-2">
                  <Image className="h-4 w-4" />
                  <span>Screenshot</span>
                </h2>
                <a
                  href={complaint.screenshotURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={complaint.screenshotURL}
                    alt="Screenshot"
                    className="max-w-full h-auto rounded-lg border border-gray-200 hover:border-primary-500 transition"
                  />
                </a>
              </div>
            )}

            {/* Voice Note */}
            {complaint.voiceNoteURL && (
              <div>
                <h2 className="text-sm font-medium text-gray-500 mb-2 flex items-center space-x-2">
                  <Mic className="h-4 w-4" />
                  <span>Voice Note</span>
                </h2>
                <audio controls className="w-full">
                  <source src={complaint.voiceNoteURL} />
                  Your browser does not support the audio element.
                </audio>
              </div>
            )}

            {/* Admin Reply */}
            {complaint.adminReply && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h2 className="text-sm font-medium text-blue-900 mb-2">Admin Reply</h2>
                <p className="text-blue-800 whitespace-pre-wrap">{complaint.adminReply}</p>
                {complaint.repliedAt && (
                  <p className="text-xs text-blue-600 mt-2">
                    {format(new Date(complaint.repliedAt), "MMMM dd, yyyy, HH:mm", { locale: enUS })}
                  </p>
                )}
              </div>
            )}

            {/* Admin Actions */}
            {isAdmin && (
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <h2 className="text-lg font-semibold text-gray-900">Admin Actions</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Change Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="inReview">In Review</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reply (Optional)
                  </label>
                  <textarea
                    value={adminReply}
                    onChange={(e) => setAdminReply(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
                    placeholder="Write a reply to the student..."
                  />
                </div>

                <button
                  onClick={handleStatusUpdate}
                  disabled={updating || newStatus === complaint.status}
                  className="flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <Send className="h-5 w-5" />
                  <span>{updating ? 'Updating...' : 'Update Status and Send Reply'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

