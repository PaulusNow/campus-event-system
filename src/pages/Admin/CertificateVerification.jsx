import { useState } from 'react';
import { FileBadge, Check, X, Search } from 'lucide-react';

const CertificateVerification = () => {
  const [certificateId, setCertificateId] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  const handleVerify = () => {
    // Mock verification logic
    if (certificateId === 'CERT-12345') {
      setVerificationResult({
        valid: true,
        studentName: 'John Doe',
        eventName: 'Tech Conference 2023',
        date: '2023-11-15'
      });
    } else {
      setVerificationResult({ valid: false });
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Certificate Verification</h1>
      
      <div className="bg-white rounded-lg shadow p-6 mb-6 border border-slate-200">
        <div className="flex items-center mb-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="text-slate-400" size={18} />
            </div>
            <input
              type="text"
              placeholder="Enter Certificate ID"
              value={certificateId}
              onChange={(e) => setCertificateId(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8] transition-all"
            />
          </div>
          <button
            onClick={handleVerify}
            className="ml-4 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white px-4 py-2 rounded-lg flex items-center transition-colors"
          >
            <FileBadge className="mr-2" size={18} />
            Verify
          </button>
        </div>

        {verificationResult && (
          <div className={`p-4 rounded-lg ${verificationResult.valid ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className="flex items-center">
              {verificationResult.valid ? (
                <>
                  <Check className="text-green-500 mr-2" size={24} />
                  <div>
                    <h3 className="font-medium text-green-800">Valid Certificate</h3>
                    <p className="text-sm text-green-700 mt-1">
                      Student: {verificationResult.studentName}<br />
                      Event: {verificationResult.eventName}<br />
                      Date: {verificationResult.date}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <X className="text-red-500 mr-2" size={24} />
                  <div>
                    <h3 className="font-medium text-red-800">Invalid Certificate</h3>
                    <p className="text-sm text-red-700 mt-1">
                      The certificate ID could not be verified. Please check the ID and try again.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6 border border-slate-200">
        <h2 className="text-lg font-semibold mb-4">How to Verify Certificates</h2>
        <ol className="list-decimal list-inside space-y-2 text-slate-700">
          <li>Enter the Certificate ID found at the bottom of the certificate</li>
          <li>Click the "Verify" button</li>
          <li>View the verification results</li>
          <li>Contact admin if there are any discrepancies</li>
        </ol>
      </div>
    </div>
  );
};

export default CertificateVerification;