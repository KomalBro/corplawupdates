const formationTypes = [
  {
    title: 'Private Limited Company',
    steps: [
      'Name reservation via RUN/Part A of SPICe+',
      'Draft MOA/AOA and obtain DSCs',
      'File SPICe+ Part B with AGILE-PRO',
      'PAN/TAN allotment and bank account opening'
    ],
    documents: ['ID proofs', 'Address proofs', 'NOC for registered office'],
    timeline: '7-10 working days'
  },
  {
    title: 'Limited Liability Partnership (LLP)',
    steps: [
      'RUN-LLP name reservation',
      'LLP Agreement drafting',
      'File FiLLiP form',
      'File LLP Agreement within 30 days of incorporation'
    ],
    documents: ['ID proofs', 'Address proofs', 'Subscriber sheet'],
    timeline: '7-12 working days'
  },
  {
    title: 'One Person Company (OPC)',
    steps: [
      'Name reservation',
      'Nominee consent',
      'SPICe+ filing with AGILE-PRO',
      'Certificate of Incorporation issuance'
    ],
    documents: ['ID proofs', 'Address proofs', 'Nominee consent'],
    timeline: '7-10 working days'
  },
  {
    title: 'Section 8 Company',
    steps: [
      'Drafting main objects and charitable purpose',
      'Name reservation (Section 8)',
      'Filing SPICe+ with declarations in INC-14/15',
      'License issuance and incorporation'
    ],
    documents: ['Draft MOA/AOA', 'INC-14/INC-15 declarations'],
    timeline: '15-20 working days'
  }
];

export default function CompanyFormationPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Company Formation Guides</h1>
        <p className="text-slate-600">
          Step-by-step process, eligibility, documents, and timelines for common
          entity types.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {formationTypes.map((item) => (
          <div
            key={item.title}
            className="rounded border bg-white p-5 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-lg">{item.title}</h2>
              <span className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600">
                {item.timeline}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Steps</h4>
              <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                {item.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-800">Documents</h4>
              <p className="text-sm text-slate-700">{item.documents.join(', ')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

