type Block = { heading: string } | { text: string } | { list: string[] };

export type Article = {
  /** Also the name of the cover in public/images/articles. */
  slug: string;
  title: string;
  /** Left out when the first publication date isn't known. */
  date?: string;
  /** The article on LinkedIn, where it was first published. */
  linkedIn?: string;
  /** With a body, the article has its own page here. Without one, its card leads to LinkedIn. */
  body?: Block[];
};

const pulse = (path: string) => `https://www.linkedin.com/pulse/${path}/`;

/** Newest first. Articles are in English only, as first published. */
export const articles: Article[] = [
  {
    slug: 'erp-for-pharmacies',
    title: 'ERP for Retail and Wholesale Pharmacies',
    date: '2024-04-15',
    linkedIn: pulse('erp-retail-wholesale-pharmacies-innsof-mt13c'),
  },
  {
    slug: 'prescription-for-pharma-success',
    title: 'Your Prescription for Pharma Success!',
    date: '2024-04-01',
    linkedIn: pulse('your-prescription-pharma-success-innsof-ye9oc'),
  },
  {
    slug: 'ecommerce-security',
    title: 'E-commerce Security: Safeguarding Transactions through ERP Systems',
    date: '2024-03-15',
    linkedIn: pulse('e-commerce-security-safeguarding-transactions-through-erp-systems-ugtcc'),
  },
  {
    slug: 'ai-in-mobile-apps',
    title: 'The Role Of Artificial Intelligence In Mobile App Development',
    date: '2024-03-01',
    linkedIn: pulse('role-artificial-intelligence-mobile-app-development-private-ltd--04ewc'),
  },
  {
    slug: 'procurement-automation',
    title: 'Procurement Automation in Supply Chain Management',
    date: '2024-02-15',
    linkedIn: pulse('procurement-automation-supply-chain-management-innsof-zlrqc'),
  },
  {
    slug: 'inventory-management-strategy',
    title: 'Inventory Management Strategy for Enhancing Operational Efficiency',
    date: '2024-02-01',
    linkedIn: pulse('inventory-management-strategy-enhancing-operational-efficiency-gz44c'),
  },
  {
    slug: 'what-is-pharma-erp',
    title: 'What is Pharma ERP and how is it implemented?',
    date: '2024-01-15',
    linkedIn: pulse('what-pharma-erp-how-implemented-innsof-6eswc'),
  },
  {
    slug: 'innsof-financials',
    title: 'Accelerate Business Growth with Innsof Financials',
    date: '2024-01-01',
    linkedIn: pulse('accelerate-business-growth-innsof-financials-innsof-icrbc'),
  },
  // From /service/details on the old site, where the date and author were placeholders.
  {
    slug: 'cloud-erp-benefits',
    title: 'The Role of Cloud ERP in Modern Business Operations',
    body: [
      {
        text: 'In modern business operations, agile and scalable solutions are essential to stay ahead of the competition in the digital era. One such transformative force is cloud ERP, which is revolutionizing the landscape of enterprise resource planning. In this article, we will discuss the significant role and benefits of using cloud ERP in transforming modern business operations.',
      },
      {
        text: 'Cloud ERP (enterprise resource planning) is a type of software solution system that operates on a vendor’s cloud platform rather than on an on-premises network. This allows organizations to access information through the internet.',
      },
      {
        text: 'This software streamlines business processes, data, and applications, including inventory, order, and supply chain management, and supports procurement, production, distribution, and fulfillment.',
      },
      { heading: 'Benefits of cloud ERP software' },
      {
        list: [
          'Automating repetitive tasks and reducing the need for manual workarounds results in a more efficient workflow.',
          'A centralized database that connects all departments and applications for real-time data sharing.',
          'The system can be accessed anytime and anywhere, without any geographical limitations.',
          'Customizable dashboards and reports.',
          'You can use one system to manage multiple companies and get consolidated reports.',
          'Customers are free from infrastructural and maintenance costs with vendor-managed IT hardware, data servers, support, and upgrades.',
          'Fast, vendor-supported implementation.',
          'Customers can adjust their use of the ERP system with flexible licensing to accommodate fluctuating needs.',
          'Vendor-ensured data security includes physical access control, environmental protection, disaster recovery, and regular maintenance.',
          'Adaptable software that scales with the customer’s business.',
        ],
      },
      {
        text: 'Using cloud ERP software provides several benefits to achieve these goals and drive growth. As you continue to scale your operations, it requires innovative and reliable tools to improve efficiencies, accessibility, and cost savings.',
      },
    ],
  },
];
