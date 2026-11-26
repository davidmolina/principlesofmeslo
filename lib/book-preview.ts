type PreviewChapter = {
  slug: string;
  title: string;
  summary?: string;
};

type PreviewSection = {
  slug: string;
  title: string;
  chapters: PreviewChapter[];
};

export const bookPreviewSections: PreviewSection[] = [
  {
    slug: 'front-matter',
    title: 'Front Matter',
    chapters: [
      { slug: 'dedication', title: 'Dedication' },
      { slug: 'foreword', title: 'Foreword' },
      { slug: 'preface', title: 'Preface' },
      { slug: 'introduction', title: 'Introduction' },
    ],
  },
  {
    slug: 'part-i-intro-meslo',
    title: 'Part I · Introduction to MESLO',
    chapters: [
      {
        slug: 'mentor-protege-philosophy',
        title: 'Mentor Protégé Philosophy',
        summary: 'How mentors pass on the judgment and habits that new estimators need.',
      },
      {
        slug: 'understanding-the-cashflow-quadrant',
        title: 'Understanding the Cashflow Quadrant',
        summary: 'A look at how employees, self-employed people, owners, and investors earn income.',
      },
      {
        slug: 'certifications-and-licenses',
        title: 'Certifications and Licenses',
        summary: 'The role of credentials and licensing in preparing a business to take on work.',
      },
      {
        slug: 'elements-of-a-healthy-business',
        title: 'Elements of a Healthy Business',
        summary: 'How financial discipline and repeatable operations support a healthy business.',
      },
      {
        slug: 'improved-estimating-workflows',
        title: 'Improved Estimating Workflows',
        summary: 'How a consistent estimating process helps teams capture scope and review assumptions.',
      },
      {
        slug: 'business-sustainability',
        title: 'Business Sustainability',
        summary: 'What it takes to keep a business viable beyond its next job or sales cycle.',
      },
    ],
  },
  {
    slug: 'part-ii-meslo-formula',
    title: 'Part II · The MESLO Formula',
    chapters: [
      {
        slug: 'materials',
        title: 'Materials',
        summary: 'How material quantities, unit prices, and waste affect the cost of a job.',
      },
      {
        slug: 'equipment',
        title: 'Equipment',
        summary: 'What to consider when estimating the cost of equipment needed for the work.',
      },
      {
        slug: 'subcontractors',
        title: 'Subcontractors',
        summary: 'How to compare quotes and spot gaps in what subcontractors have agreed to cover.',
      },
      {
        slug: 'labor',
        title: 'Labor',
        summary: 'How crew hours, productivity, and labor burden shape an estimate.',
      },
      {
        slug: 'other-costs',
        title: 'Other Costs',
        summary: 'A look at project expenses that can fall outside the main cost categories.',
      },
      {
        slug: 'insurance-bond',
        title: 'Insurance/Bond',
        summary: 'Where insurance and bonding requirements factor into the price of a job.',
      },
      {
        slug: 'overhead-value-of-t',
        title: 'Overhead and the Value of t',
        summary: 'How to account for the cost of keeping the business running when pricing its work.',
      },
      {
        slug: 'profit-value-of-x',
        title: 'Profit and the Value of x',
        summary: 'How profit fits into a price after direct and indirect costs are accounted for.',
      },
      {
        slug: 'taxes',
        title: 'Taxes',
        summary: 'Where taxes enter the calculation when moving from cost to price.',
      },
    ],
  },
  {
    slug: 'part-iii-operationalizing-back-office',
    title: 'Part III · Operationalizing Your Back Office',
    chapters: [
      {
        slug: 'strategy-and-internet-pipes',
        title: 'Strategy and the Internet Pipes',
        summary: 'The digital foundations that help a team communicate, share files, and keep work moving.',
      },
      {
        slug: 'operations-permanent-delegation',
        title: 'Operations and Permanent Delegation',
        summary: 'How to hand off recurring responsibilities so work can move forward without the owner.',
      },
      {
        slug: 'tactical-safety-briefing',
        title: 'Tactical and Safety Briefing',
        summary: 'How briefings align the team on the work ahead, individual responsibilities, and safety.',
      },
    ],
  },
  {
    slug: 'closing',
    title: 'Closing',
    chapters: [
      { slug: 'final-thoughts', title: 'Final Thoughts' },
      { slug: 'acknowledgments', title: 'Acknowledgments' },
    ],
  },
  {
    slug: 'reference',
    title: 'Reference',
    chapters: [
      { slug: 'glossary', title: 'Glossary' },
      { slug: 'references', title: 'References' },
    ],
  },
];

export const bookPreviewExcerpt = [
  'An estimate is different from an actual.',
  'An estimate is a guesstimate that includes material, equipment, subcontractors, labor, other ancillary, insurance/bond, overhead, profit, and tax costs to perform the work.',
  'This is service pricing strategy and the basis for every contractor.',
];
