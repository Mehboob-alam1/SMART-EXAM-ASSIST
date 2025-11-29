import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Clock, CheckCircle, AlertCircle, Search, Filter, UserPlus } from 'lucide-react';
import { Layout } from '../components/Layout';
import { subscribeToAllComplaints, getComplaintStats } from '../firebase/firestore';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';

export const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inReview: 0, resolved: 0 });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const unsubscribe = subscribeToAllComplaints((data) => {
      setComplaints(data);
      setFilteredComplaints(data);
      setLoading(false);
      
      // Calcola stats
      setStats({
        total: data.length,
        pending: data.filter(c => c.status === 'pending').length,
        inReview: data.filter(c => c.status === 'inReview').length,
        resolved: data.filter(c => c.status === 'resolved').length
      });
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let filtered = complaints;

    // Filtro per status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(c => c.status === statusFilter);
    }

    // Filtro per ricerca
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(c =>
        c.examName?.toLowerCase().includes(term) ||
        c.studentRegNo?.toLowerCase().includes(term) ||
        c.issueType?.toLowerCase().includes(term) ||
        c.description?.toLowerCase().includes(term)
      );
    }

    setFilteredComplaints(filtered);
  }, [searchTerm, statusFilter, complaints]);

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
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage all student complaints</p>
          </div>
          <Link
            to="/create-student"
            className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition shadow-md"
          >
            <UserPlus className="h-5 w-5" />
            <span>Create Student</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.pending}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Review</p>
                <p className="text-2xl font-bold text-blue-600 mt-1">{stats.inReview}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-green-600 mt-1">{stats.resolved}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by exam, student, type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="inReview">In Review</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>

        {/* Complaints List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Complaints ({filteredComplaints.length})
            </h2>
          </div>
          
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            </div>
          ) : filteredComplaints.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>No complaints found</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredComplaints.map((complaint) => (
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
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">Student:</span> {complaint.studentRegNo}
                      </p>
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

