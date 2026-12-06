export interface Credential {
  id: string;
  title: string;
  issuer: string;
  issuerLogo: string;
  credentialName: string;
  issueDate: string;
  credentialId: string;
  certificatePreviewImage: string;
  assessmentResult: {
    score: string;
    evidenceImage: string;
    evidenceLabel: string;
  };
  pdfUrl: string;
  assessmentCoverage: string[];
  verificationNotes: string;
  isFeatured: boolean;
}

export interface PrivacyFirstCredential {
  id: string;
  title: string;
  issuer: string;
  courseWindow: string;
  standing: string;
  consolidatedScore: string;
  scoreBreakdown: {
    onlineAssignments: string;
    proctoredExam: string;
  };
  rollNumber: string;
  certificateId: string;
  notes: string;
}

export interface WorkshopCredential {
  id: string;
  title: string;
  obtainedFrom: string;
  organizedBy: string;
  participantName: string;
  pinNumber: string;
  department: string;
  topics: string[];
}

export const credentialsList: Credential[] = [
  {
    id: 'bmd-davinci-colorist-20',
    title: "The Colorist's Guide to DaVinci Resolve 20",
    issuer: 'Blackmagic Design',
    issuerLogo: '/certificates/blackmagic-design-logo.jpeg',
    credentialName: 'Certified User',
    issueDate: 'October 21, 2026',
    credentialId: 'B02B-2855-AD74-49DB',
    certificatePreviewImage: '/certificates/davinci-resolve-20-certificate-preview.png',
    assessmentResult: {
      score: '94%',
      evidenceImage: '/certificates/davinci-resolve-20-assessment-evidence.jpeg',
      evidenceLabel: 'Blackmagic Design End-User Assessment Score Sheet (94%)'
    },
    pdfUrl: '/certificates/COLOR20-EN-ENDUSER_CertLetter_20261022_060027.pdf',
    assessmentCoverage: [
      'Color Correction & Tonal Balancing',
      'Node-Based Color Grading',
      'Power Windows & Qualifiers',
      'Color Management',
      'Project Delivery'
    ],
    verificationNotes: 'Official signed End-User Certification letter issued by Blackmagic Design upon passing the comprehensive online examination.',
    isFeatured: true
  },
  {
    id: 'vlsi-design-verilog-internship',
    title: 'Internship — VLSI Design Using Verilog',
    issuer: 'Dept. of EEE, Sanketika Vidya Parishad Engineering College & Datapro',
    issuerLogo: '/certificates/blackmagic-design-logo.jpeg',
    credentialName: 'Verified Internship',
    issueDate: '2024–2025',
    credentialId: 'Regd. No-323132914075',
    certificatePreviewImage: '/certificates/davinci-resolve-20-certificate-preview.png',
    assessmentResult: {
      score: 'Completed',
      evidenceImage: '/certificates/davinci-resolve-20-assessment-evidence.jpeg',
      evidenceLabel: 'VLSI Design & Verilog Training Signatories (Mr. P. Murari, HOD EEE)'
    },
    pdfUrl: '',
    assessmentCoverage: [
      'Verilog HDL Modeling',
      'VLSI Design Flows',
      'Digital Logic Synthesis',
      'Circuit Simulation'
    ],
    verificationNotes: 'Affiliated to Andhra University, Visakhapatnam. AICTE-approved institution training in VLSI design and Verilog HDL under Department HOD Mr. P. Murari.',
    isFeatured: false
  }
];

export const nptelCloudCredential: PrivacyFirstCredential = {
  id: 'nptel-cloud-computing-2026',
  title: 'Cloud Computing',
  issuer: 'NPTEL / SWAYAM · IIT Kharagpur',
  courseWindow: '12-week course · Jul–Oct 2026',
  standing: 'Elite',
  consolidatedScore: '77%',
  scoreBreakdown: {
    onlineAssignments: '24.38 / 25',
    proctoredExam: '52.5 / 75',
  },
  rollNumber: 'NPTEL26CS150S673402488',
  certificateId: 'NOC-7GK9-C3JC-Y66TV',
  notes: 'Ministry of Education (Govt. of India) SWAYAM / NPTEL course certification from IIT Kharagpur. Listed as verified IDs and score breakdown only.',
};

export const solarWindWorkshopCredential: WorkshopCredential = {
  id: 'alathala-renewable-solar-wind',
  title: 'Workshop Certificate — Renewable Energy Solar and Wind',
  obtainedFrom: 'M.R.A.G.R Government Polytechnic, Vizianagaram',
  organizedBy: 'ALATHALA Industries Pvt Limited, Visakhapatnam',
  participantName: 'Geddada Devicharan',
  pinNumber: '2103800057',
  department: 'Department of Electrical and Electronics Engineering',
  topics: [
    'Solar Photovoltaic Systems',
    'Wind Energy Conversion',
    'Power Conditioning & Inverters',
  ],
};

