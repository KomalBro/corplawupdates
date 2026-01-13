import { ComplianceDoc, McaUpdateDoc, PostDoc } from '@/types/content';

export const demoMcaUpdates: McaUpdateDoc[] = [
  {
    id: 'mca-1',
    title: 'MCA extends timeline for CSR-2 filing',
    authority: 'MCA',
    notification_no: 'General Circular 09/2025',
    date: '2025-01-05',
    summary:
      'MCA has extended the deadline for filing CSR-2 for FY 2023-24 up to 31 March 2025.',
    fullText: 'Detailed circular on CSR-2 extension and compliance steps.',
    pdf_url: 'https://i.ibb.co/47qb1BD/placeholder.pdf',
    tags: ['CSR', 'Compliance'],
    createdAt: '2025-01-05',
    pinned: true
  },
  {
    id: 'mca-2',
    title: 'Relaxation for LLP Form-11 filing with additional fees',
    authority: 'MCA',
    notification_no: 'Notification G.S.R. 19(E)',
    date: '2024-12-20',
    summary:
      'MCA announces waiver of additional fees for LLP Form-11 filed up to 31 Jan 2025.',
    pdf_url: 'https://i.ibb.co/47qb1BD/placeholder.pdf',
    tags: ['LLP', 'Fees'],
    createdAt: '2024-12-20',
    pinned: false
  }
];

export const demoPosts: PostDoc[] = [
  {
    id: 'post-1',
    title: 'Private Limited Company Incorporation Checklist',
    slug: 'pvtltd-incorporation-checklist',
    content:
      'Step-by-step guide on name approval, MOA/AOA drafting, SPICe+ filing, and post-incorporation compliance.',
    category: 'company-formation',
    tags: ['Incorporation', 'SPICe+'],
    status: 'published',
    createdAt: '2024-12-15',
    updatedAt: '2024-12-15',
    seo: {
      metaTitle: 'Private Limited Incorporation Checklist | CorpLawUpdates',
      metaDescription:
        'Actionable checklist for registering a Private Limited Company in India.'
    },
    readTimeMinutes: 6,
    heroImageUrl: 'https://i.ibb.co/7CxKdJm/hero-placeholder.jpg'
  },
  {
    id: 'post-2',
    title: 'Annual ROC Filings: AOC-4, MGT-7, and timelines',
    slug: 'annual-roc-filings-aoc4-mgt7',
    content:
      'Understand annual financial statement filing (AOC-4), annual return (MGT-7/7A), and penalties for delays.',
    category: 'annual-filings',
    tags: ['ROC', 'Compliance'],
    status: 'published',
    createdAt: '2024-12-10',
    updatedAt: '2024-12-12',
    readTimeMinutes: 5
  }
];

export const demoCompliances: ComplianceDoc[] = [
  {
    id: 'comp-jan-gst',
    title: 'GSTR-3B for December',
    due_date: '2025-01-20',
    entity_type: 'All registered GST taxpayers',
    recurrence: 'monthly'
  },
  {
    id: 'comp-llp-form11',
    title: 'LLP Form 11 (Annual Return)',
    due_date: '2025-05-30',
    entity_type: 'LLP',
    recurrence: 'yearly'
  }
];

