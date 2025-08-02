import React, { useState, useEffect } from 'react';
import ProgressBar from '@/components/ProgressBar.jsx';
import './ReferralTracker.css';

const ReferralTracker = () => {
  const [referralCode, setReferralCode] = useState('');
  const [referralCount, setReferralCount] = useState(5); // Initial mock data
  const [tickets, setTickets] = useState(1); // Initial mock data
  const [isLoading, setIsLoading] = useState(true);
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

  useEffect(() => {
    // User ka referral code fetch karein
    const fetchReferralCode = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_BASE_URL}/referral`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setReferralCode(data.referralCode);
      } catch (err) {
        setError('Referral code fetch karne mein विफल. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReferralCode();
  }, [API_BASE_URL]);

  const handleCopy = () => {
    const referralLink = `https://talentkonnect-staging.vercel.app/register?ref=${referralCode}`;
    navigator.clipboard.writeText(referralLink);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000); // 2 second baad state reset karein
  };

  const simulateReferral = async () => {
    // Ek naya referral simulate karein
    if (!referralCode) {
        setError('Referral code is not available yet.');
        return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/referral`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ referralCode }),
      });
      const data = await response.json();
      setReferralCount(data.referralCount);
      setTickets(data.ticketsGranted);
    } catch (err) {
      console.error("Referral simulation failed:", err);
    }
  };

  const referralLink = `https://talentkonnect.com/register?ref=${referralCode}`;

  return (
    <div className="flex justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Referral Tracker</h2>
        <p className="text-center text-gray-500 mb-8">Apne doston ko refer karein aur tickets jeetein!</p>
        
        <div className="mb-6">
          <label htmlFor="referral-link" className="block text-sm font-medium text-gray-700 mb-1">
            Aapka Unique Referral Link
          </label>
          <div className="flex items-center">
            <input
              id="referral-link"
              type="text"
              value={isLoading ? 'Loading...' : referralLink}
              readOnly
              className="referral-input"
            />
            <button
              onClick={handleCopy}
              disabled={isLoading || !referralCode}
              className="copy-button"
            >
              {isCopied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>

        <div className="mb-8">
          <ProgressBar currentValue={referralCount} maxValue={25} />
        </div>
        
        <div className="text-center">
          <p className="text-lg font-medium text-gray-700 mb-4">
            Aapke paas <span className="font-bold text-indigo-600">{tickets}</span> ticket(s) hain.
          </p>
          <button
            onClick={simulateReferral}
            disabled={isLoading || !referralCode}
            className="w-full px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Simulate a Successful Referral
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReferralTracker;
