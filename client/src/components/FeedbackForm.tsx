import { useState } from 'react';
import axiosInstance from '../api/axiosInstance';

interface FeedbackFormProps {
  hospitalId: string;
  onSuccess: () => void;
}

const FeedbackForm = ({ hospitalId, onSuccess }: FeedbackFormProps) => {
  const [formData, setFormData] = useState({
    cleanliness: 3,
    staffBehavior: 3,
    availability: 3,
    equipment: 3,
    amenities: 3,
    affordability: 3,
    comment: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'comment' ? value : parseInt(value),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axiosInstance.post('/api/feedback', {
        hospitalId,
        ...formData,
      });
      onSuccess();
      setFormData({
        cleanliness: 3,
        staffBehavior: 3,
        availability: 3,
        equipment: 3,
        amenities: 3,
        affordability: 3,
        comment: '',
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  const sliderLabels = [
    { name: 'cleanliness', label: 'Cleanliness' },
    { name: 'staffBehavior', label: 'Staff Behavior' },
    { name: 'availability', label: 'Availability' },
    { name: 'equipment', label: 'Equipment' },
    { name: 'amenities', label: 'Amenities' },
    { name: 'affordability', label: 'Affordability' },
  ];

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 space-y-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Give Feedback</h3>

      {sliderLabels.map(({ name, label }) => (
        <div key={name} className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-gray-700 font-medium">{label}</label>
            <span className="text-[#2563EB] font-semibold">{formData[name as keyof typeof formData]}</span>
          </div>
          <input
            type="range"
            name={name}
            min="1"
            max="5"
            value={formData[name as keyof typeof formData]}
            onChange={handleChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
        </div>
      ))}

      <div>
        <label className="block text-gray-700 font-medium mb-2">Comment (Optional)</label>
        <textarea
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
          placeholder="Share your experience..."
        />
      </div>

      {error && <div className="text-red-500 text-sm">{error}</div>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#2563EB] text-white py-3 rounded-lg hover:bg-[#1d4ed8] transition-all font-semibold disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
};

export default FeedbackForm;

