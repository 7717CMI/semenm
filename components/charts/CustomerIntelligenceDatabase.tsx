'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Customer Information
  customerName: string
  businessOverview: string
  industryVertical: string
  totalAnnualRevenue: string
  customerSizeScale: string
  // Contact Details
  keyContactPerson: string
  designation: string
  emailAddress: string
  phoneNumber: string
  linkedInProfile: string
  websiteUrl: string
  // Professional Drivers (for Proposition 2)
  keyBuyingCriteria: string
  keyPainPoints: string
  upcomingTriggersAndInitiatives: string
  // Purchasing Behaviour Metrics (for Proposition 3)
  budgetOwnership: string
  procurementModel: string
  preferredEngagementType: string
  // Solution Requirements (for Proposition 3)
  preferredSolutionType: string
  preferredDeploymentModel: string
  preferredFingerprintSensorConfiguration: string
  // CMI Insights (for Proposition 3)
  performanceExpectations: string
  customerBenchmarking: string
  additionalComments: string
}

// Sample data - Veterinary Semen Analysis Market Customers
const sampleCustomerData: CustomerData[] = [
  {
    customerName: 'IMV Technologies',
    businessOverview: 'Animal reproduction technology, CASA systems, Semen analyzers, AI equipment',
    industryVertical: 'Animal Health & Reproduction',
    totalAnnualRevenue: '185',
    customerSizeScale: 'Large multinational supplier with global distribution network',
    keyContactPerson: 'Dr. Philippe Vandepitte',
    designation: 'CEO',
    emailAddress: 'philippe.vandepitte@imv-technologies.com',
    phoneNumber: '+33 2 54 74 49 00',
    linkedInProfile: 'linkedin.com/company/imv-technologies',
    websiteUrl: 'www.imv-technologies.com',
    keyBuyingCriteria: 'High accuracy motility analysis, Multi-species compatibility, Integration with AI systems, User-friendly interface, Regulatory compliance',
    keyPainPoints: 'High equipment costs, Training requirements for technicians, Maintenance and calibration needs, Data management complexity',
    upcomingTriggersAndInitiatives: 'Expansion into emerging markets, Mobile CASA system adoption, AI-powered analysis features, Cloud-based data management',
    budgetOwnership: 'R&D and product development teams, Regional sales divisions',
    procurementModel: 'Direct manufacturing with global distribution partners, Long-term service contracts',
    preferredEngagementType: 'Strategic partnerships with breeding organizations, Technical collaboration with research institutions',
    preferredSolutionType: 'Complete reproduction technology solutions including equipment, consumables, and training',
    preferredDeploymentModel: 'On-site installation with technical support, Cloud integration for data management',
    preferredFingerprintSensorConfiguration: 'N/A - Veterinary equipment',
    performanceExpectations: 'High accuracy motility assessment, Fast processing time, Reliable repeatability, ISO compliance',
    customerBenchmarking: 'Market leader in animal reproduction technology',
    additionalComments: 'Global presence with strong position in cattle, swine, and equine markets'
  },
  {
    customerName: 'Hamilton Thorne Ltd.',
    businessOverview: 'CASA systems manufacturer, Laser systems, Imaging solutions for reproductive biology',
    industryVertical: 'Life Sciences & Animal Reproduction',
    totalAnnualRevenue: '82',
    customerSizeScale: 'Mid-size specialized provider with strong North American and European presence',
    keyContactPerson: 'David Wolf',
    designation: 'CEO',
    emailAddress: 'dwolf@hamiltonthorne.com',
    phoneNumber: '+1 978 965 3050',
    linkedInProfile: 'linkedin.com/company/hamilton-thorne',
    websiteUrl: 'www.hamiltonthorne.com',
    keyBuyingCriteria: 'Advanced imaging technology, AI-powered analysis, User-friendly software, Multi-species support, Regulatory approvals',
    keyPainPoints: 'Competition from low-cost alternatives, Need for continuous software updates, Training and support requirements',
    upcomingTriggersAndInitiatives: 'AI integration for automated analysis, Mobile CASA development, Expansion into Asian markets, Cloud-based platforms',
    budgetOwnership: 'Product development and engineering teams, Sales and marketing divisions',
    procurementModel: 'Direct sales with distributor network, Service contract renewals, Equipment upgrade programs',
    preferredEngagementType: 'Partnerships with veterinary clinics and breeding centers, Research collaborations with universities',
    preferredSolutionType: 'Complete CASA systems with software, hardware, and consumables',
    preferredDeploymentModel: 'Desktop and mobile CASA systems, Cloud connectivity for remote analysis',
    preferredFingerprintSensorConfiguration: 'N/A - Veterinary CASA equipment',
    performanceExpectations: 'High precision motility analysis, Real-time processing, User-friendly interface, Regulatory compliance',
    customerBenchmarking: 'Leading CASA system provider in North America',
    additionalComments: 'Strong focus on innovation and customer support'
  },
  {
    customerName: 'Minitube GmbH',
    businessOverview: 'Animal reproduction technology, Semen storage systems, CASA systems, AI consumables',
    industryVertical: 'Animal Breeding & Reproduction',
    totalAnnualRevenue: '165',
    customerSizeScale: 'Large global provider with extensive product portfolio',
    keyContactPerson: 'Dr. Thomas Bloch',
    designation: 'Managing Director',
    emailAddress: 't.bloch@minitube.de',
    phoneNumber: '+49 8542 4181 0',
    linkedInProfile: 'linkedin.com/company/minitube',
    websiteUrl: 'www.minitube.com',
    keyBuyingCriteria: 'Complete solution offering, Quality and reliability, Global service network, Innovation in cryopreservation',
    keyPainPoints: 'Competition from regional players, Regulatory compliance across markets, Need for technical training',
    upcomingTriggersAndInitiatives: 'Digital transformation of breeding data, Automated semen processing systems, Expansion in Asia-Pacific',
    budgetOwnership: 'Product management and R&D departments, Regional sales teams',
    procurementModel: 'Manufacturing with global distribution network, Direct and distributor sales channels',
    preferredEngagementType: 'Long-term partnerships with breeding associations, Technical seminars and training programs',
    preferredSolutionType: 'Complete reproduction technology solutions including storage, analysis, and AI equipment',
    preferredDeploymentModel: 'On-site equipment with service contracts, Training and technical support',
    preferredFingerprintSensorConfiguration: 'N/A - Animal reproduction equipment',
    performanceExpectations: 'High quality standards, Reliable cryopreservation, Accurate semen analysis, Comprehensive support',
    customerBenchmarking: 'Global market leader in animal reproduction technology',
    additionalComments: 'Family-owned company with strong reputation for quality'
  },
  {
    customerName: 'Microptic S.L.',
    businessOverview: 'CASA systems, Microscopy solutions, Image analysis software, Veterinary diagnostics',
    industryVertical: 'Life Sciences & Veterinary Diagnostics',
    totalAnnualRevenue: '28',
    customerSizeScale: 'Mid-size specialized provider with strong European presence',
    keyContactPerson: 'Dr. Marc Yeste',
    designation: 'Scientific Director',
    emailAddress: 'm.yeste@microptic.com',
    phoneNumber: '+34 93 224 15 91',
    linkedInProfile: 'linkedin.com/company/microptic',
    websiteUrl: 'www.microptic.com',
    keyBuyingCriteria: 'Advanced image analysis algorithms, User-friendly software, Accurate motility assessment, Research-grade quality',
    keyPainPoints: 'Competition from larger manufacturers, Software development costs, Market education needs',
    upcomingTriggersAndInitiatives: 'AI-powered analysis features, Mobile CASA development, Expansion into Latin America and Asia',
    budgetOwnership: 'R&D and product development teams, Sales and distribution management',
    procurementModel: 'Direct manufacturing with distributor partnerships, Service and software maintenance contracts',
    preferredEngagementType: 'Collaborations with research institutions, Technical partnerships with veterinary schools',
    preferredSolutionType: 'Specialized CASA systems with advanced software for research and clinical use',
    preferredDeploymentModel: 'Desktop CASA systems with cloud integration, Remote support and updates',
    preferredFingerprintSensorConfiguration: 'N/A - CASA equipment',
    performanceExpectations: 'Research-grade accuracy, Comprehensive analysis parameters, User-friendly interface',
    customerBenchmarking: 'Specialized provider with strong research focus',
    additionalComments: 'Known for innovation in image analysis technology'
  },
  {
    customerName: 'Genus plc',
    businessOverview: 'Animal genetics, Breeding services, Bovine and porcine genetics, Reproductive technologies',
    industryVertical: 'Animal Genetics & Breeding',
    totalAnnualRevenue: '685',
    customerSizeScale: 'Large multinational with global breeding operations',
    keyContactPerson: 'Stephen Wilson',
    designation: 'CEO',
    emailAddress: 's.wilson@genusplc.com',
    phoneNumber: '+44 1256 347100',
    linkedInProfile: 'linkedin.com/company/genus-plc',
    websiteUrl: 'www.genusplc.com',
    keyBuyingCriteria: 'Quality semen analysis equipment, Integration with breeding programs, Data management capabilities, Reliability',
    keyPainPoints: 'Need for standardization across facilities, Training for global teams, Equipment maintenance and support',
    upcomingTriggersAndInitiatives: 'Digital breeding platforms, Genomic selection integration, Expansion in emerging markets',
    budgetOwnership: 'Operations and technology departments, Regional facility managers',
    procurementModel: 'Centralized procurement with global contracts, Multi-year equipment and service agreements',
    preferredEngagementType: 'Strategic vendor partnerships, Technical support and training programs',
    preferredSolutionType: 'Complete semen analysis solutions with data management integration',
    preferredDeploymentModel: 'Standardized systems across global facilities, Cloud-based data platforms',
    preferredFingerprintSensorConfiguration: 'N/A - Animal genetics',
    performanceExpectations: 'High reliability, Consistent results across facilities, Integration with breeding databases',
    customerBenchmarking: 'Leading global animal genetics company',
    additionalComments: 'Major customer for semen analysis equipment across cattle and pig operations'
  },
  {
    customerName: 'ABS Global Inc.',
    businessOverview: 'Cattle genetics, Artificial insemination, Reproductive technologies, Breeding services',
    industryVertical: 'Animal Genetics & Dairy',
    totalAnnualRevenue: '420',
    customerSizeScale: 'Large multinational with extensive breeding operations',
    keyContactPerson: 'Ryan Collison',
    designation: 'CEO',
    emailAddress: 'r.collison@absglobal.com',
    phoneNumber: '+1 608 846 3721',
    linkedInProfile: 'linkedin.com/company/abs-global',
    websiteUrl: 'www.absglobal.com',
    keyBuyingCriteria: 'Accuracy of semen quality assessment, Integration with breeding programs, Ease of use, Service support',
    keyPainPoints: 'Standardization across global facilities, Technician training requirements, Equipment calibration',
    upcomingTriggersAndInitiatives: 'Genomic testing integration, Automation of semen processing, Expansion in Asia and Latin America',
    budgetOwnership: 'Production and quality control departments, Technology and innovation team',
    procurementModel: 'Global procurement strategy, Long-term vendor partnerships, Volume-based contracts',
    preferredEngagementType: 'Strategic partnerships with equipment suppliers, Technical collaboration and support',
    preferredSolutionType: 'Reliable semen analyzers with proven track record in commercial operations',
    preferredDeploymentModel: 'Standardized equipment across processing centers, Integration with quality management systems',
    preferredFingerprintSensorConfiguration: 'N/A - Cattle genetics',
    performanceExpectations: 'Consistent and accurate results, High throughput capability, Minimal maintenance requirements',
    customerBenchmarking: 'Major player in global cattle genetics',
    additionalComments: 'Large-scale user of semen analysis technology'
  },
  {
    customerName: 'CRV Holding B.V.',
    businessOverview: 'Cattle breeding cooperative, Artificial insemination services, Genetic improvement programs',
    industryVertical: 'Animal Breeding & Dairy',
    totalAnnualRevenue: '380',
    customerSizeScale: 'Large cooperative with extensive European operations',
    keyContactPerson: 'Dirk Jan Faber',
    designation: 'CEO',
    emailAddress: 'd.faber@crv4all.com',
    phoneNumber: '+31 488 458 888',
    linkedInProfile: 'linkedin.com/company/crv',
    websiteUrl: 'www.crv4all.com',
    keyBuyingCriteria: 'Reliable semen quality assessment, Integration with breeding data systems, User training and support',
    keyPainPoints: 'Maintaining quality standards across facilities, Equipment standardization, Technical support needs',
    upcomingTriggersAndInitiatives: 'Digital breeding platforms, Automated semen processing, International expansion',
    budgetOwnership: 'Operations and quality assurance departments, Technology innovation team',
    procurementModel: 'Cooperative purchasing model, Long-term equipment suppliers, Service contracts',
    preferredEngagementType: 'Long-term partnerships, Technical training programs, Quality assurance collaboration',
    preferredSolutionType: 'Proven semen analysis equipment with strong service support',
    preferredDeploymentModel: 'Standardized equipment across breeding centers, Integration with data management systems',
    preferredFingerprintSensorConfiguration: 'N/A - Animal breeding',
    performanceExpectations: 'Accurate and repeatable results, Easy operation, Reliable performance, Strong service support',
    customerBenchmarking: 'Major European breeding cooperative',
    additionalComments: 'Focus on dairy cattle genetics and quality'
  },
  {
    customerName: 'Select Sires Inc.',
    businessOverview: 'Dairy and beef cattle genetics, Artificial insemination, Breeding services, Genetic testing',
    industryVertical: 'Animal Genetics & Dairy',
    totalAnnualRevenue: '295',
    customerSizeScale: 'Large cooperative with North American focus',
    keyContactPerson: 'David Thorbahn',
    designation: 'President & CEO',
    emailAddress: 'd.thorbahn@selectsires.com',
    phoneNumber: '+1 614 873 4683',
    linkedInProfile: 'linkedin.com/company/select-sires',
    websiteUrl: 'www.selectsires.com',
    keyBuyingCriteria: 'Accuracy and reliability, Integration with quality control processes, Technical support, Cost-effectiveness',
    keyPainPoints: 'Equipment maintenance, Technician training, Standardization across locations',
    upcomingTriggersAndInitiatives: 'Genomic selection programs, Automated processing systems, Quality management digitalization',
    budgetOwnership: 'Quality control and operations departments, Technology investment committee',
    procurementModel: 'Cooperative purchasing, Long-term vendor relationships, Equipment replacement cycles',
    preferredEngagementType: 'Vendor partnerships with strong service support, Training and technical assistance',
    preferredSolutionType: 'Reliable CASA systems and semen analyzers for commercial operations',
    preferredDeploymentModel: 'Distributed systems across processing facilities, Centralized data management',
    preferredFingerprintSensorConfiguration: 'N/A - Cattle breeding',
    performanceExpectations: 'High reliability, Accurate motility assessment, User-friendly operation, Minimal downtime',
    customerBenchmarking: 'Leading US cattle breeding cooperative',
    additionalComments: 'Major user of semen analysis technology for quality control'
  },
  {
    customerName: 'Zoetis Inc.',
    businessOverview: 'Animal health products, Veterinary diagnostics, Reproductive health products, Vaccines',
    industryVertical: 'Animal Health & Pharmaceuticals',
    totalAnnualRevenue: '8,100',
    customerSizeScale: 'Large multinational animal health company',
    keyContactPerson: 'Kristin Peck',
    designation: 'CEO',
    emailAddress: 'k.peck@zoetis.com',
    phoneNumber: '+1 973 822 7000',
    linkedInProfile: 'linkedin.com/in/kristinpeck',
    websiteUrl: 'www.zoetis.com',
    keyBuyingCriteria: 'Integration with reproductive health products, Veterinary practice compatibility, Data connectivity, Reliability',
    keyPainPoints: 'Market education needs, Integration with veterinary workflows, Competition from specialized providers',
    upcomingTriggersAndInitiatives: 'Digital animal health platforms, Reproductive diagnostics expansion, Point-of-care solutions',
    budgetOwnership: 'Diagnostics division, Product development teams, Strategic partnerships group',
    procurementModel: 'OEM partnerships for diagnostic equipment, Distribution through veterinary channels',
    preferredEngagementType: 'Strategic partnerships with diagnostic equipment manufacturers, Co-development opportunities',
    preferredSolutionType: 'Veterinary practice-friendly diagnostic solutions, Integration with broader health management',
    preferredDeploymentModel: 'Point-of-care solutions for veterinary clinics, Integration with practice management software',
    preferredFingerprintSensorConfiguration: 'N/A - Animal health',
    performanceExpectations: 'Veterinary practice compatibility, User-friendly operation, Reliable results, Service support',
    customerBenchmarking: 'World leader in animal health',
    additionalComments: 'Strategic interest in reproductive diagnostics and breeding technologies'
  },
  {
    customerName: 'Boehringer Ingelheim Animal Health',
    businessOverview: 'Animal health products, Veterinary pharmaceuticals, Vaccines, Diagnostic solutions',
    industryVertical: 'Animal Health & Pharmaceuticals',
    totalAnnualRevenue: '5,200',
    customerSizeScale: 'Large multinational with global animal health operations',
    keyContactPerson: 'Roxane Wilms',
    designation: 'Head of Animal Health',
    emailAddress: 'r.wilms@boehringer-ingelheim.com',
    phoneNumber: '+49 6132 77 0',
    linkedInProfile: 'linkedin.com/company/boehringer-ingelheim-animal-health',
    websiteUrl: 'www.boehringer-ingelheim.com',
    keyBuyingCriteria: 'Integration with animal health portfolio, Quality and reliability, Veterinary market fit, Global service capability',
    keyPainPoints: 'Market adoption challenges, Integration with existing products, Training requirements',
    upcomingTriggersAndInitiatives: 'Digital health solutions, Reproductive health program expansion, Precision livestock farming',
    budgetOwnership: 'Animal health R&D, Business development teams, Regional operations',
    procurementModel: 'Strategic partnerships and licensing, OEM agreements, Distribution partnerships',
    preferredEngagementType: 'Long-term strategic partnerships, Co-development programs, Technology licensing',
    preferredSolutionType: 'Innovative reproductive health solutions compatible with animal health products',
    preferredDeploymentModel: 'Integration with animal health management programs, Veterinary practice solutions',
    preferredFingerprintSensorConfiguration: 'N/A - Animal health',
    performanceExpectations: 'High quality standards, Regulatory compliance, Market acceptability, Strong support',
    customerBenchmarking: 'Major animal health company with reproduction focus',
    additionalComments: 'Growing interest in reproductive technologies and diagnostics'
  }
]

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)
  const [activeIntelTab, setActiveIntelTab] = useState<'customer' | 'distributor'>('customer')

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  // Common Customer Information header cells (5 columns)
  const renderCustomerInfoHeaders = () => (
    <>
      <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
        <div>Customer Name/Company Name</div>
      </th>
      <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Business Overview</div>
        <div className="font-normal text-[10px] text-gray-600">(Smartphone OEMs and tablet manufacturers, Laptop and notebook manufacturers, Wearables OEMs (smartwatches, fitness bands, rings), Smart card and biometric payment card manufacturers)</div>
      </th>
      <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
        <div>Industry Vertical</div>
        <div className="font-normal text-[10px] text-gray-600">(Consumer Electronics, Automotive, Transportation, Healthcare, Industrial, etc.)</div>
      </th>
      <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
        <div>Total Annual Revenue (US$ Million)</div>
      </th>
      <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Customer Size / Scale</div>
        <div className="font-normal text-[10px] text-gray-600">(Large multinational OEMs with high volume procurement, Mid size consumer electronics brands, Regional device assemblers and ODMs, Specialized biometric solution providers)</div>
      </th>
    </>
  )

  // Common Contact Details header cells (6 columns)
  const renderContactHeaders = () => (
    <>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Key Contact Person</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Designation/Role</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Email Address</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Phone/WhatsApp Number</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">LinkedIn Profile</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">Website URL</th>
    </>
  )

  // Common Customer Information data cells (5 columns)
  const renderCustomerInfoCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerName}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.businessOverview}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.industryVertical}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black text-right">${customer.totalAnnualRevenue}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerSizeScale}</td>
    </>
  )

  // Common Contact Details data cells (6 columns)
  const renderContactCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designation}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
      </td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
      </td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
      </td>
    </>
  )

  // Professional Drivers header cells (3 columns)
  const renderProfessionalDriversHeaders = () => (
    <>
      <th className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Key Buying Criteria</div>
        <div className="font-normal text-[10px] text-gray-600">(Accuracy and false acceptance rate (FAR) and false rejection rate (FRR), Sensor type (capacitive, optical, ultrasonic), Power consumption and battery efficiency, Cost per unit and scalability, Integration with existing chipset and software, Certification and security standards compliance, Reliability and lifecycle support)</div>
      </th>
      <th className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Key Pain Points</div>
        <div className="font-normal text-[10px] text-gray-600">(High cost of advanced fingerprint ICs, Performance issues under wet, dirty, or oily fingers, Integration complexity with device hardware and OS, Supply chain dependency and lead time risk, Security vulnerabilities and spoofing risks, Limited differentiation between vendors)</div>
      </th>
      <th className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Upcoming Triggers and Initiatives</div>
        <div className="font-normal text-[10px] text-gray-600">(Technology Innovation or Product Launches, Standardization and Security Certification, OEM Adoption Expansion, Regulatory & Government Initiatives, Enterprise Security Deployments, Strategic Partnerships and Alliances)</div>
      </th>
    </>
  )

  // Professional Drivers data cells
  const renderProfessionalDriversCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyBuyingCriteria}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyPainPoints}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.upcomingTriggersAndInitiatives}</td>
    </>
  )

  // Purchasing Behaviour Metrics header cells (3 columns)
  const renderPurchasingHeaders = () => (
    <>
      <th className="bg-[#E0CFE0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Budget Ownership</div>
        <div className="font-normal text-[10px] text-gray-600">(Product development and R&D departments, Hardware engineering and device design teams, IT security and compliance teams for enterprise and government buyers, Centralized procurement and sourcing departments, Senior management for strategic supplier agreements, Program management offices for large volume device rollouts)</div>
      </th>
      <th className="bg-[#E0CFE0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Procurement Model</div>
        <div className="font-normal text-[10px] text-gray-600">(Direct sourcing from fingerprint sensor IC manufacturers/Long term supply contracts with approved vendors/Spot sourcing or multi vendor strategy to reduce supply risk/OEM and ODM based procurement for integrated device manufacturing/Framework agreements with volume discounts based on forecast)</div>
      </th>
      <th className="bg-[#E0CFE0] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Preferred Engagement Type</div>
        <div className="font-normal text-[10px] text-gray-600">(Strategic partnerships with key IC suppliers/Early stage collaboration during product design and prototyping/Technical co development and customization support/Vendor qualification programs with pilot testing/Long term relationship driven engagement rather than spot buying/After sales technical support and firmware updates)</div>
      </th>
    </>
  )

  // Purchasing Behaviour Metrics data cells
  const renderPurchasingCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.budgetOwnership}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.procurementModel}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredEngagementType}</td>
    </>
  )

  // Solution Requirements header cells (3 columns)
  const renderSolutionHeaders = () => (
    <>
      <th className="bg-[#FFE4B5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Preferred Solution Type</div>
        <div className="font-normal text-[10px] text-gray-600">(Fingerprint sensor IC manufacturers (fabless and IDM players)/ Integrated sensor module suppliers/ System integrators for security and access control solutions)</div>
      </th>
      <th className="bg-[#FFE4B5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Preferred Deployment Model</div>
        <div className="font-normal text-[10px] text-gray-600">(Embedded integration into smartphones, laptops, wearables, and IoT devices/ Device level integration with software processing)/ Hardware level integration with secure enclave or TPM/Plug and play modules for access control and attendance systems)</div>
      </th>
      <th className="bg-[#FFE4B5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Preferred Fingerprint Sensor Configuration</div>
        <div className="font-normal text-[10px] text-gray-600">(Capacitive/Optical/Ultrasonic)</div>
      </th>
    </>
  )

  // Solution Requirements data cells
  const renderSolutionCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredSolutionType}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredDeploymentModel}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredFingerprintSensorConfiguration}</td>
    </>
  )

  // CMI Insights header cells (3 columns)
  const renderCMIHeaders = () => (
    <>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
        <div>Performance Expectations</div>
        <div className="font-normal text-[10px] text-gray-600">(Fast response and unlock time/ High accuracy with low FAR and FRR/High availability and uptime reliability/Low false alarm and anti spoofing and liveness detection)</div>
      </th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Customer Benchmarking Summary</div>
        <div className="font-normal text-[10px] text-gray-600">(Potential Customers)</div>
      </th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
        <div>Customer Additional Comments/Notes by CMI team</div>
      </th>
    </>
  )

  // CMI Insights data cells (3 columns)
  const renderCMICells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.performanceExpectations}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerBenchmarking}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.additionalComments}</td>
    </>
  )

  // Proposition 1 Table - NEW STRUCTURE (5 + 4 columns)
  const renderPreposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={5} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              COMPANY INFORMATION
            </th>
            <th colSpan={4} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CONTACT DETAILS
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Company Information Headers */}
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              Company Name
            </th>
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[120px]">
              Year Established
            </th>
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              Headquarters
            </th>
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              No. of Employees (est.)(if available)
            </th>
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              Revenue/Turnover (if available), (US$ Mn, 2024)
            </th>
            {/* Contact Details Headers */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">
              Key Contact Person
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">
              Email Address (verified / generic)
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">
              Phone / WhatsApp Number
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">
              Website URL
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => {
            // Company-specific data
            const companyData: { [key: string]: { year: string; headquarters: string; employees: string } } = {
              'IMV Technologies': { year: '1964', headquarters: 'L\'Aigle, France', employees: '450' },
              'Hamilton Thorne Ltd.': { year: '1980', headquarters: 'Beverly, MA, USA', employees: '185' },
              'Minitube GmbH': { year: '1970', headquarters: 'Tiefenbach, Germany', employees: '420' },
              'Microptic S.L.': { year: '1990', headquarters: 'Barcelona, Spain', employees: '65' },
              'Genus plc': { year: '1994', headquarters: 'Basingstoke, UK', employees: '3,100' },
              'ABS Global Inc.': { year: '1941', headquarters: 'DeForest, WI, USA', employees: '1,200' },
              'CRV Holding B.V.': { year: '1874', headquarters: 'Arnhem, Netherlands', employees: '2,400' },
              'Select Sires Inc.': { year: '1965', headquarters: 'Plain City, OH, USA', employees: '850' },
              'Zoetis Inc.': { year: '2013', headquarters: 'Parsippany, NJ, USA', employees: '14,100' },
              'Boehringer Ingelheim Animal Health': { year: '1885', headquarters: 'Ingelheim, Germany', employees: '10,500' }
            }

            const data = companyData[customer.customerName] || { year: 'xx', headquarters: 'xx', employees: 'xx' }

            return (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                {/* Company Information Cells */}
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerName}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{data.year}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{data.headquarters}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{data.employees}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black text-right">${customer.totalAnnualRevenue}</td>
                {/* Contact Details Cells */}
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                  <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneNumber}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                  <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )

  // Proposition 2 Table - Customer Info (5) + Contact (6) + Professional Drivers (3) = 14 columns
  const renderPreposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={5} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderCustomerInfoHeaders()}
            {renderContactHeaders()}
            {renderProfessionalDriversHeaders()}
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactCells(customer)}
              {renderProfessionalDriversCells(customer)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 3 Table - All sections: Customer Info (5) + Contact (6) + Professional Drivers (3) + Purchasing (3) + Solution (3) + CMI (3) = 23 columns
  const renderPreposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={5} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
            <th colSpan={3} className="bg-[#D8BFD8] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Purchasing Behaviour Metrics
            </th>
            <th colSpan={3} className="bg-[#FFDAB9] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Solution Requirements
            </th>
            <th colSpan={3} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderCustomerInfoHeaders()}
            {renderContactHeaders()}
            {renderProfessionalDriversHeaders()}
            {renderPurchasingHeaders()}
            {renderSolutionHeaders()}
            {renderCMIHeaders()}
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderCustomerInfoCells(customer)}
              {renderContactCells(customer)}
              {renderProfessionalDriversCells(customer)}
              {renderPurchasingCells(customer)}
              {renderSolutionCells(customer)}
              {renderCMICells(customer)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Sample Distributor Data
  const distributorData = [
    {
      name: 'Global Tech Distributors Inc.',
      headquarters: 'San Francisco, CA, USA',
      geographicalPresence: 'North America, Europe, Asia Pacific',
      productCategory: 'Semen Analyzers, Temperature Control Equipment',
      email: 'info@globaltechdist.com',
      phone: '+1 415-555-0100',
      website: 'www.globaltechdist.com'
    },
    {
      name: 'MedSupply International',
      headquarters: 'London, UK',
      geographicalPresence: 'Europe, Middle East, Africa',
      productCategory: 'Sample Handling & Consumables, Kits & Reagents',
      email: 'contact@medsupplyintl.com',
      phone: '+44 20 7946 0958',
      website: 'www.medsupplyintl.co.uk'
    },
    {
      name: 'Asia Pacific Medical Solutions',
      headquarters: 'Singapore',
      geographicalPresence: 'Asia Pacific, Middle East',
      productCategory: 'CASA Systems, Automated Microscopes',
      email: 'sales@apmedsolutions.com.sg',
      phone: '+65 6234 5678',
      website: 'www.apmedsolutions.com.sg'
    },
    {
      name: 'BioMed Distribution Network',
      headquarters: 'Toronto, Canada',
      geographicalPresence: 'North America',
      productCategory: 'All Product Categories',
      email: 'info@biomeddist.ca',
      phone: '+1 416-555-0200',
      website: 'www.biomeddist.ca'
    },
    {
      name: 'European HealthTech Supplies',
      headquarters: 'Berlin, Germany',
      geographicalPresence: 'Europe',
      productCategory: 'Temperature Control Equipment, Sample Collection Tools',
      email: 'vertrieb@euhealthtech.de',
      phone: '+49 30 1234 5678',
      website: 'www.euhealthtech.de'
    },
    {
      name: 'LatAm Medical Equipment Co.',
      headquarters: 'São Paulo, Brazil',
      geographicalPresence: 'Latin America',
      productCategory: 'Semen Analyzers, Consumables',
      email: 'contato@latammedequip.com.br',
      phone: '+55 11 3456 7890',
      website: 'www.latammedequip.com.br'
    },
    {
      name: 'Middle East BioTech Trading',
      headquarters: 'Dubai, UAE',
      geographicalPresence: 'Middle East, Africa',
      productCategory: 'CASA Systems, Software Solutions',
      email: 'sales@mebiotech.ae',
      phone: '+971 4 123 4567',
      website: 'www.mebiotech.ae'
    }
  ]

  // Distributor Intelligence Table
  const renderDistributorIntelligenceTable = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={4} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              COMPANY INFORMATION
            </th>
            <th colSpan={3} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CONTACT DETAILS
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Company Information Headers */}
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              Company Name
            </th>
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              Headquarters
            </th>
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              Geographical Presence
            </th>
            <th className="bg-[#E8D4B8] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              Product/Product Category
            </th>
            {/* Contact Details Headers */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">
              Email Address (verified / generic)
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">
              Phone / WhatsApp Number
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap">
              Website URL
            </th>
          </tr>
        </thead>
        <tbody>
          {distributorData.map((distributor, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {/* Company Information Cells */}
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.name}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.headquarters}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.geographicalPresence}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.productCategory}</td>
              {/* Contact Details Cells */}
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${distributor.email}`}>{distributor.email}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.phone}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${distributor.website}`} target="_blank" rel="noopener noreferrer">{distributor.website}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Intelligence Database</h2>

      {/* Tab Navigation */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="flex gap-4">
          <button
            onClick={() => setActiveIntelTab('customer')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeIntelTab === 'customer'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
            }`}
          >
            Customer Intelligence
          </button>
          <button
            onClick={() => setActiveIntelTab('distributor')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeIntelTab === 'distributor'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
            }`}
          >
            Distributor Intelligence
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeIntelTab === 'customer' ? (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-black mb-4">Customer Intelligence Database</h3>
          {renderPreposition1Table()}
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-black mb-4">Distributor Intelligence Database</h3>
          {renderDistributorIntelligenceTable()}
        </div>
      )}
    </div>
  )
}
