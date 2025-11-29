import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { subscribeToStudentComplaints } from '../firebase/firestore';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';

export const StudentDashboard = () => {
  const { userData } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userData?.regNo) return;

    const unsubscribe = subscribeToStudentComplaints(userData.regNo, (data) => {
      setComplaints(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userData]);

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
      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || styles.pending}`}>
        <Icon className="h-3 w-3" />
        <span>{labels[status] || status}</span>
      </span>
    );
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Welcome, {userData?.name || userData?.regNo}
            </p>
          </div>
          <Link
            to="/report-issue"
            className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition shadow-md"
          >
            <Plus className="h-5 w-5" />
            <span>Report Issue</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Complaints</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{complaints.length}</p>
              </div>
              <FileText className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600 mt-1">
                  {complaints.filter(c => c.status === 'pending').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  {complaints.filter(c => c.status === 'resolved').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Complaints List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">My Complaints</h2>
          </div>
          
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            </div>
          ) : complaints.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>No complaints yet. Start by reporting an issue!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {complaints.map((complaint) => (
                <Link
                  key={complaint.id}
                  to={`/view-complaint/${complaint.id}`}
                  className="block px-6 py-4 hover:bg-gray-50 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {complaint.examName}
                        </h3>
                        {getStatusBadge(complaint.status)}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-medium">Type:</span> {complaint.issueType}
                      </p>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {complaint.description}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        {format(new Date(complaint.timestamp), "MMMM dd, yyyy, HH:mm", { locale: enUS })}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

