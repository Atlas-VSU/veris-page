export type LegalSection = {
  title: string;
  body: string;
};

export type LegalContentProps = {
  title: string;
  emphasis: string;
  effectiveDate: string;
  sections: readonly LegalSection[];
  notice: string;
};

export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    title: "1. Introduction",
    body: "VERIS respects your privacy and is committed to protecting personal data in compliance with the Data Privacy Act of 2012 (Republic Act No. 10173) of the Philippines. This policy explains how we process information when you use our platform.",
  },
  {
    title: "2. Legal Basis for Processing",
    body: "Personal data is processed based on contractual necessity, legitimate interests, legal obligations, and, where applicable, the consent of the data subject. For organizational data, the Subscriber acts as the Personal Information Controller (PIC), and we act as the Personal Information Processor (PIP).",
  },
  {
    title: "3. Information We Collect",
    body: "From Subscribing Organizations: Organization name and logo, officer names and emails, official contact details, and payment information. From Students/Members: Student ID numbers, full names, course/year level, attendance timestamps, and payment verification data. Children's Data: If a user is below the age of majority, processing of personal data shall be subject to applicable laws and university policies.",
  },
  {
    title: "4. Cookies and Session Management",
    body: "The Service may use cookies and similar technologies to maintain user sessions, improve security, remember preferences, and analyze platform usage. This includes tokens utilized for authentication and secure state management.",
  },
  {
    title: "5. International Data Transfers and Third-Party Services",
    body: "Some information may be processed or stored in data centers located outside the Philippines through trusted cloud providers. Appropriate safeguards are implemented to ensure compliance with applicable data protection laws. We utilize the following third-party services: Firebase Authentication, Cloud Firestore, Firebase Storage, Google OAuth.",
  },
  {
    title: "6. Data Sharing and Disclosure",
    body: "Data is securely isolated. Authorized officers can only access their respective organization's data. We do not sell data. Information is only shared with trusted cloud infrastructure providers or if strictly mandated by law or formal university administration inquiries.",
  },
  {
    title: "7. Data Breach Notification",
    body: "In the event of a personal data breach affecting personal information, we will comply with applicable notification requirements under the Data Privacy Act of 2012 and the guidelines set by the National Privacy Commission (NPC).",
  },
  {
    title: "8. Data Retention",
    body: "Personal data is retained only for as long as necessary to fulfill the operational purposes of the Subscriber's contract. We are responsible for deleting student data from their respective dashboards once it is no longer required, or once the student graduated, filed a LOA or any reason from discontinuing in his studies.",
  },
  {
    title: "9. Rights of the Data Subject",
    body: "Under the Data Privacy Act of 2012, users have the right to be informed, access, object, dispute, and request the erasure or blocking of their data. Students seeking to exercise these rights regarding their organization records should first direct their requests to the respective Subscriber (the organization).",
  },
  {
    title: "10. Contact Information",
    body: "For data privacy concerns, policy inquiries, or technical assistance regarding data rights, please contact our designated privacy representative: Data Protection Officer (DPO), Email: veris-dev@vsu.edu.ph",
  },
];

export const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    title: "1. Definitions",
    body: "• Service: The VERIS platform, including its software, interfaces, and related documentation.\n• Subscriber: The university registered organization entering into a subscription agreement to use the Service.\n• Officers (Authorized Users): Individuals designated by the Subscriber to manage the organization's account and access the platform's administrative features.\n• Students (End Users/Data Subjects): Individuals whose attendance, clearance, and payment data are managed within the Service by the Subscriber.",
  },
  {
    title: "2. Acceptance of Terms",
    body: "By accessing, subscribing to, or using the Service, the Subscriber and its Officers agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the Service. We may revise these Terms from time to time. Continued use of the Service after the effective date of updated Terms constitutes acceptance of the revised Terms.",
  },
  {
    title: "3. Intellectual Property",
    body: "All software, source code, branding, logos, user interface designs, documentation, and related intellectual property remain the exclusive property of VERIS. Subscribers may not copy, modify, distribute, sublicense, resell, or create derivative works from the Service except as expressly permitted.",
  },
  {
    title: "4. Description of Service and Data Processing",
    body: "The platform provides software-as-a-service (SaaS) solutions for university organizations. By using the Service, the Subscriber authorizes the platform to process personal data solely for the purpose of providing attendance management, managing fees, fines, clearance, payment processing, reporting, security, backup, and technical support.",
  },
  {
    title: "5. Data Ownership and Roles",
    body: "The Subscriber remains the owner and controller of all student and organizational data uploaded to the Service. The platform acts solely as a service provider (Personal Information Processor) that processes such information on behalf of the Subscriber for the purpose of delivering the subscribed services.",
  },
  {
    title: "6. Subscription and Payment Terms",
    body: "• Billing Cycle: Subscription plans are billed on a per-semester basis unless otherwise specified in a separate written agreement.\n• Fees and Refunds: Subscribers agree to pay the fees associated with their chosen subscription tier. Subscription fees are generally non-refundable except where required by applicable Philippine law or expressly provided in the subscription agreement.\n• Upgrades/Downgrades: Tier upgrades can be requested at any time, subject to prorated billing. Downgrades take effect at the end of the current billing cycle.",
  },
  {
    title: "7. Acceptable Use Policy",
    body: "Subscribers and their Officers must use the platform responsibly. Organizations may not:\n• Attempt to hack, bypass security, or reverse engineer the software.\n• Scrape data or use automated systems to extract platform information.\n• Share Officer accounts among multiple individuals, unless explicitly authorized by the Service Provider.\n• Upload malicious files or harmful code.\n• Abuse the payment verification system or conduct fraudulent transactions.\n• Impersonate other users or organizations.",
  },
  {
    title: "8. Security Responsibilities",
    body: "While the platform implements enhanced security measures, Subscribers are explicitly responsible for:\n• Protecting passwords and implementing secure login practices.\n• Promptly informing us of the officers who must be removed with their access from the site.\n• Ensuring any imported data (such as member directories) is accurate and legally obtained.\n• All activities performed using their officer accounts.",
  },
  {
    title: "9. Service Suspension and Termination",
    body: "We reserve the right to suspend or terminate a Subscriber's access to the Service for reasons including, but not limited to: unpaid subscriptions, fraudulent payment activity, sharing of officer accounts without consent, platform abuse, repeated security violations, or direct disciplinary requests from university administration.",
  },
  {
    title: "10. Warranty Disclaimer",
    body: 'The Service is provided "AS IS" and "AS AVAILABLE." We disclaim all warranties, whether express or implied, regarding the platform\'s fitness for a particular purpose or uninterrupted availability.',
  },
  {
    title: "11. Limitation of Liability",
    body: "To the maximum extent permitted by Philippine law, the Service shall not be liable for indirect, incidental, consequential, or special damages arising from the use or inability to use the platform. This includes losses stemming from server downtime, internet outages, university network failures, or force majeure events.",
  },
  {
    title: "12. Governing Law and Dispute Resolution",
    body: "These Terms shall be governed by the laws of the Republic of the Philippines. Any disputes shall be settled through amicable negotiation, or if unresolved, in the competent local courts of Baybay City, Leyte.",
  },
];
