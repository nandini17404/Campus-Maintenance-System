import React from 'react';

export default function TermsAndConditions() {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <h1 className="text-3xl font-bold text-purple-900 mb-6">Terms and Conditions</h1>
      
      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-purple-900 mb-3">1. Service Usage</h2>
          <p>By using our campus maintenance scheduling system, you agree to follow these terms and conditions. The service is provided for scheduling maintenance tasks and managing facility maintenance requests.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-purple-900 mb-3">2. User Responsibilities</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide accurate and complete information when scheduling tasks</li>
            <li>Respect the scheduling system and avoid creating conflicting bookings</li>
            <li>Cancel or reschedule maintenance tasks with appropriate notice</li>
            <li>Maintain confidentiality of your account credentials</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-purple-900 mb-3">3. Scheduling Rules</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Maintenance tasks must be scheduled at least 24 hours in advance</li>
            <li>Users can only schedule one maintenance task per venue at a time</li>
            <li>Cancellations must be made at least 12 hours before the scheduled time</li>
            <li>Priority will be given to emergency maintenance requests</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-purple-900 mb-3">4. Privacy Policy</h2>
          <li>We respect your privacy and protect your personal information. User data is collected only for the purpose of maintenance scheduling and system improvement.</li>
          <li>The India Digital Personal Data Protection Act 2023 regulates digital data processing within India, requiring explicit consent for data processing. It includes penalties for security failures, breach notifications, and provisions for cross-border data transfers with restrictions.</li>
          <li>Information Technology Act, 2000 (IT Act)
Purpose: Governs electronic commerce, data security, and cybercrimes.
Key Provisions:
Section 43A: Requires entities handling sensitive personal data (e.g., passwords, financial information) to implement "reasonable security practices."
Section 72: Imposes penalties for unauthorized access or disclosure of personal data.
Section 66C & 66E: Penalizes identity theft and violation of privacy.
Penalty for Non-Compliance: Compensation for damages caused by negligence or data breaches.</li>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-purple-900 mb-3">5. System Availability</h2>
          <p>While we strive to maintain system availability 24/7, there may be occasional downtime for maintenance or updates. Users will be notified of scheduled maintenance windows.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-purple-900 mb-3">6. Modifications</h2>
          <p>We reserve the right to modify these terms and conditions at any time. Users will be notified of significant changes to these terms.</p>
        </section>
      </div>
    </div>
  );
}