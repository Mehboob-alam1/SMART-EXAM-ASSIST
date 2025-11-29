import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, Mic, FileText } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { createComplaint, updateComplaint } from '../firebase/firestore';
import { uploadScreenshot, uploadVoiceNote } from '../firebase/storage';

const ISSUE_TYPES = [
  'Technical Issue',
  'Internet Connection',
  'System Error',
  'Unclear Question',
  'Insufficient Time',
  'Other'
];

export const ReportIssue = () => {
  const { userData } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    examName: '',
    issueType: '',
    description: ''
  });
  const [screenshot, setScreenshot] = useState(null);
  const [voiceNote, setVoiceNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleScreenshotChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setScreenshot(file);
    } else {
      setError('Please select a valid image file');
    }
  };

  const handleVoiceNoteChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type.startsWith('audio/') || file.name.endsWith('.mp3') || file.name.endsWith('.wav'))) {
      setVoiceNote(file);
    } else {
      setError('Please select a valid audio file');
    }
  };

  const removeScreenshot = () => {
    setScreenshot(null);
  };

  const removeVoiceNote = () => {
    setVoiceNote(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Crea complaint temporaneo per ottenere ID
      const complaintId = await createComplaint({
        studentRegNo: userData.regNo,
        examName: formData.examName,
        issueType: formData.issueType,
        description: formData.description,
        screenshotURL: null,
        voiceNoteURL: null
      });

      // Upload files se presenti
      let screenshotURL = null;
      let voiceNoteURL = null;

      if (screenshot) {
        screenshotURL = await uploadScreenshot(screenshot, complaintId);
      }

      if (voiceNote) {
        voiceNoteURL = await uploadVoiceNote(voiceNote, complaintId);
      }

      // Aggiorna complaint con URLs
      if (screenshotURL || voiceNoteURL) {
        await updateComplaint(complaintId, {
          screenshotURL: screenshotURL || null,
          voiceNoteURL: voiceNoteURL || null
        });
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Error creating complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Report an Issue</h1>
          <p className="text-gray-600 mt-1">Fill out the form to report a problem during the exam</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="examName" className="block text-sm font-medium text-gray-700 mb-2">
              Exam Name *
            </label>
            <input
              id="examName"
              name="examName"
              type="text"
              value={formData.examName}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              placeholder="e.g. Mathematics - Final Exam"
            />
          </div>

          <div>
            <label htmlFor="issueType" className="block text-sm font-medium text-gray-700 mb-2">
              Issue Type *
            </label>
            <select
              id="issueType"
              name="issueType"
              value={formData.issueType}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            >
              <option value="">Select a type</option>
              {ISSUE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
              placeholder="Describe the problem in detail..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Screenshot (Optional)
            </label>
            {screenshot ? (
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                <FileText className="h-5 w-5 text-gray-600" />
                <span className="flex-1 text-sm text-gray-700">{screenshot.name}</span>
                <button
                  type="button"
                  onClick={removeScreenshot}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition">
                <Upload className="h-6 w-6 text-gray-400 mr-2" />
                <span className="text-sm text-gray-600">Click to upload screenshot</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleScreenshotChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Voice Note (Optional)
            </label>
            {voiceNote ? (
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                <Mic className="h-5 w-5 text-gray-600" />
                <span className="flex-1 text-sm text-gray-700">{voiceNote.name}</span>
                <button
                  type="button"
                  onClick={removeVoiceNote}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition">
                <Mic className="h-6 w-6 text-gray-400 mr-2" />
                <span className="text-sm text-gray-600">Click to upload voice note</span>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleVoiceNoteChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

