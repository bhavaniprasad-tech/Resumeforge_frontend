import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../api/authApi';
import Loader from '../components/Loader';

const Profile = () => {
  const { user, login } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [imagePreview, setImagePreview] = useState(user?.profileImageUrl);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Upload image if selected
      if (profileImage) {
        const formDataImg = new FormData();
        formDataImg.append('image', profileImage);
        const uploadResponse = await authApi.uploadImage(formDataImg);
        const imageUrl = uploadResponse.data?.imageUrl;
        
        if (imageUrl) {
          // Update user context with new image URL
          login({ ...user, profileImageUrl: imageUrl }, localStorage.getItem('token'));
          setImagePreview(imageUrl);
          setMessage('Profile image updated successfully');
        }
      } else {
        setMessage('No changes to save');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update profile image';
      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <Loader message="Loading profile..." />;

  return (
    <div className="container mx-auto p-4 pt-20 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Profile Settings</h1>

      <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Profile Picture</h2>
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            {imagePreview ? (
              <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-500 text-2xl">{user.name?.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <p className="text-xs text-gray-500 mt-1">JPG, PNG or GIF. Max size 2MB.</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
              required
              disabled
            />
            <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
          </div>
          {message && (
            <div className={`p-3 rounded-lg ${message.includes('successfully') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
              {message}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </div>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Account Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="font-medium text-gray-600">Subscription Plan:</span>
            <span className={`ml-2 px-2 py-1 rounded text-sm font-medium ${
              user.subscriptionPlan?.toLowerCase() === 'premium'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              {user.subscriptionPlan}
            </span>
          </div>
          <div>
            <span className="font-medium text-gray-600">Email Verified:</span>
            <span className={`ml-2 ${user.emailVerified ? 'text-green-600' : 'text-red-600'}`}>
              {user.emailVerified ? '✓ Verified' : '✗ Not Verified'}
            </span>
          </div>
          <div>
            <span className="font-medium text-gray-600">Member Since:</span>
            <span className="ml-2">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
          </div>
          <div>
            <span className="font-medium text-gray-600">Last Updated:</span>
            <span className="ml-2">{user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'N/A'}</span>
          </div>
        </div>
        {user.subscriptionPlan?.toLowerCase() !== 'premium' && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              Upgrade to Premium to unlock all features and templates.
              <a href="/pricing" className="text-yellow-600 hover:text-yellow-700 font-medium ml-1">Learn more</a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;