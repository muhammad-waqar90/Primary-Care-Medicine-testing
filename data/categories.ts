import { Category } from '@/types/category';

export const CATEGORIES: Category[] = [
  // Clinical categories
  {
    id: '1',
    title: 'Clinical Emergencies & Suspected Cancer',
    description: 'Learn how serious symptoms are recognised early in primary care, with clear pathways for urgent action and referral.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop',
    slug: 'clinical-emergencies-suspected-cancer',
    group: 'clinical',
  },
  {
    id: '2',
    title: 'The Clinical Assessment',
    description: 'Master the fundamentals of patient assessment, history taking, and clinical examination in primary care settings.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop',
    slug: 'clinical-assessment',
    group: 'clinical',
  },
  {
    id: '3',
    title: 'Acute & Subacute Presentations',
    description: 'Understand the management of acute and subacute conditions presenting in primary care practice.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop',
    slug: 'acute-subacute-presentations',
    group: 'clinical',
  },
  {
    id: '4',
    title: 'System Based Medicine, Surgery & Specialties',
    description: 'Comprehensive coverage of organ systems, surgical considerations, and specialty referral pathways.',
    image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400&h=300&fit=crop',
    slug: 'system-based-medicine-surgery-specialties',
    group: 'clinical',
  },
  {
    id: '5',
    title: 'Chronic Disease Management & Reviews',
    description: 'Evidence-based approaches to managing long-term conditions and conducting effective patient reviews.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop',
    slug: 'chronic-disease-management-reviews',
    group: 'clinical',
  },
  {
    id: '6',
    title: 'Laboratory Investigations',
    description: 'Guidance on ordering, interpreting, and acting on laboratory test results in primary care.',
    image: 'https://images.unsplash.com/photo-1579165466741-7f35e4755660?w=400&h=300&fit=crop',
    slug: 'laboratory-investigations',
    group: 'clinical',
  },
  // Administration categories
  {
    id: '7',
    title: 'Primary Care Medicine in the UK',
    description: 'Understanding the structure, policies, and delivery of primary care services across the United Kingdom.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    slug: 'primary-care-medicine-uk',
    group: 'administration',
  },
  {
    id: '8',
    title: 'Clinical Administration',
    description: 'Understand the clinical systems and processes that support high-quality care in GP primary care.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
    slug: 'clinical-administration',
    group: 'administration',
  },
  {
    id: '9',
    title: 'Non-Clinical Administration',
    description: 'Essential administrative functions supporting the operation of primary care practices.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=300&fit=crop',
    slug: 'non-clinical-administration',
    group: 'administration',
  },
  {
    id: '10',
    title: 'Practice Management in Primary Care',
    description: 'Strategic and operational management principles for running effective primary care practices.',
    image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400&h=300&fit=crop',
    slug: 'practice-management-primary-care',
    group: 'administration',
  },
];

export const getClinicalCategories = (): Category[] => {
  return CATEGORIES.filter((category) => category.group === 'clinical');
};

export const getAdministrationCategories = (): Category[] => {
  return CATEGORIES.filter((category) => category.group === 'administration');
};
