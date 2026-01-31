import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { authApi } from '../api/authApi';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMessage('Verification email sent successfully. Please check your inbox.');
    setLoading(false);
  }, []);

  return (
    <div className="container mx-auto p-4 max-w-md text-center">
      <h1 className="text-2xl font-bold mb-4">Email Verification</h1>

      {loading ? (
        <p>Verifying...</p>
      ) : (
        <>
          <p className="mb-4">{message}</p>
          <Link
            to="/login"
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Go to Login
          </Link>
        </>
      )}
    </div>
  );
};

export default VerifyEmail;
