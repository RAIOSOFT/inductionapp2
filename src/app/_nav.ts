interface NavAttributes {
  [propName: string]: any;
}
interface NavWrapper {
  attributes: NavAttributes;
  element: string;
}
interface NavBadge {
  text: string;
  variant: string;
}
interface NavLabel {
  class?: string;
  variant: string;
}

export interface NavData {
  name?: string;
  url?: string;
  icon?: string;
  badge?: NavBadge;
  title?: boolean;
  children?: NavData[];
  variant?: string;
  attributes?: NavAttributes;
  divider?: boolean;
  class?: string;
  label?: NavLabel;
  status: boolean;
  wrapper?: NavWrapper;
  newName?: string;

}

export const navItems: NavData[] = [
  // {
  //   title: true,
  //   name: 'Personal details form'
  // },
  {
    name: 'Personal Details',
    url: '/personel/section1',
    variant: 'psec1',
    status: false,
    class: 'style',
    newName: 'PERSONAL FILE'

  },
  {
    name: 'Bank Details',
    url: '/personel/section2',
    variant: 'psec2',
    status: false,
    class: 'style',
    newName: 'PERSONAL DETAILS FORM (Section2)'
  },
  {
    name: 'Entitlement For Work In UK',
    url: '/personel/section3',
    variant: 'psec3',
    status: false,
    class: 'style',
    newName: 'PERSONAL DETAILS FORM (Section3)'
  },
  {
    name: 'Next Of Kin Details',
    url: '/personel/section4',
    variant: 'psec4',
    status: false,
    class: 'style',
    newName: 'PERSONAL DETAILS FORM (Section4)'
  },
  {
    name: 'Equal Opportunities Monitoring Form',
    url: '/personel/section5',
    variant: 'psec5',
    status: false,
    class: 'style',
    newName: 'PERSONAL DETAILS FORM (Section5)'
  },
  {
    name: 'Reference',
    url: '/personel/section6',
    variant: 'psec6',
    status: false,
    class: 'style',
    newName: 'PERSONAL DETAILS FORM (Section6)'
  },
  // {
  //   title: true,
  //   name: 'P46 FORM'
  // },
  {
    name: 'P45 FORM',
    url: '/p45form/section1',
    variant: 'form46',
    status: false,

  },
  // {
  //   title: true,
  //   name: 'OPT-OUT Agreement'
  // },
  {
    name: 'OPT-OUT Agreement',
    url: '/agreement/work',
    variant: 'agreement',
    status: false
  },
  // {
  //   title: true,
  //   name: 'QHSE_HEALTH Monitoring'
  // },
  {
    name: 'Health Monitoring Form',
    url: '/health/section1',
    variant: 'health',
    status: false
  },
  {
    name: 'Criminal Convictions Form',
    url: '/criminalconviction/section1',
    variant: 'criminal',
    status: false
  },
  // {
  //   title: true,
  //   name: 'Training Certificate'
  // },
  {
    name: 'Qualification/Certificates',
    url: '/traininganalysis/section1',
    variant: 'training',
    status: false
  },
  // {
  //   title: true,
  //   name: 'Drug and Alcohol Test'
  // },
  {
    name: 'Drug and Alcohol Test',
    url: '/drugs&alcohol/section1',
    variant: 'drugs',
    status: false
  },
  // {
  //   title: true,
  //   name: 'Induction Video'
  // },
  {
    name: 'Personal Files',
    url: '/contractfile/section1',
    variant: 'contractfile',
    status: false
  },
  {
    name: 'Induction Video',
    url: '/inductionvideo',
    variant: 'inductionvideo',
    status: false
  },
  // {
  //   name: 'printall',
  //   url: '/inductionvideo',
  //   variant: 'inductionvideo',
  //   status: false
  // }

];
