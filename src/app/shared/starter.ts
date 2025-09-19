// export class Starter {
//   public displayName?: string;
//   public surname?: string;
//   public firstname?: string;
//   public middlename?: string;
//   public title?: string;
//   public email?: string;
//   public contactNo?: number;
//   public role: string;
//   public maritalstatus: string;
//   public sex: string;
//   public dob: any;
//   public photoURL?: any;
//   public insuranceno: string;
//   public drivinglicenceno: string;
//   public uid?: string;
//   public address?: string;
//   public cdate?: any;
//   public completiondate?: any;
//   public supervisor?: string;
//   public employer: string;
//   public contractorname?: string;
//   public employername: string;
//   public contractorid?: string;
//   public inductionbyname: string;
//   public inductionBy: string;
//   public postcode?: any;
//   public accountnumber?: string;
//   public sortcode?: string;
//   public accountname?: string;
//   public bankname?: string;
//   public idprocedure1 = [
//     { qtn: 'Passport for British citizen', option: undefined, docUrl: [] },
//     { qtn: 'National Passport/I D EEA', option: undefined, docUrl: [] },
//     { qtn: 'Travel endorsement documents / Residents Permit', option: undefined, docUrl: [] },
//     { qtn: 'Registration Card issued by Home Office', option: undefined, docUrl: [] }
//   ];
//   public idprocedure2 = [
//     { qtn: 'P45 or P60 N.I Card, or Letter from government', option: undefined, docUrl: [] },
//     { qtn: 'Full Birth Certificate', option: undefined, docUrl: [] },
//     { qtn: 'Certificate of Registration/Naturalization/British citizen', option: undefined, docUrl: [] },
//     { qtn: 'Letter from Home Office', option: undefined, docUrl: [] },
//     { qtn: 'Work Permit', option: undefined, docUrl: [] }
//   ];
//   public passportno?: string;
//   public nationality?: string;
//   public kinName?: string;
//   public relation?: string;
//   public kincontactno?: string;
//   public kinconsent?: boolean;
//   public refrenceCompanyName?: string;
//   public refrenceName?: string;
//   public refrenceDesignation?: string;
//   public refrenceContactno?: string;
//   public refrenceEmail?: string;
//   public pformConsent?: boolean;
//   public pformSignUrl?: string;
//   public pformfilldate?: any;
//   public employeStatment1?: string;
//   public employeStatment2?: string;
//   public employeStatment3?: string;
//   public studentLoanNotfullyPaid?: string;
//   public studyFinishBeforeApril6?: string;
//   public studentLoanType2?: string;
//   public isAgreestudentLoanRepayAsperTerm?: string;
//   public healthmonitoring?: any;
//   public purposeofTest?: string;
//   public drugConsent1?: boolean;
//   public drugConsent2?: boolean;
//   public drugConsent3?: boolean;
//   public drugTestResult?: string;
//   public alcoholBreathResult?: string;
//   public alcoholTestResult?: string;
//   public alcoholConsent?: string;
//   public employeeSignUrl: string;
//   public alcoholTestCarriedBy: string;
//   public alcoholTestCarriedSignUrl: string;
//   public workAgreement1?: boolean;
//   public agreeSignUrl?: string;
//   public isAnyhealthDisability: string;
//   public healthissueDetails: string;
// }

export const MedicalQtn = [
  {condition: 'Do you or have you suffered from epilepsy, fits, blackouts or sudden dizziness?', option: 'No'},
  {condition: 'Do you have or have you had back or joint problems?', option: 'No'},
  {condition: 'Do you have difficulty in moving rapidly over short distances on foot, including on slopes, steps or rough ground?', option: 'No'},
  {condition: 'Would you have difficulty in looking over either shoulder?', option: 'No'},
  {condition: 'Do you have or have you ever had skin problems, e.g. dermatitis?', option: 'No'},
  {condition: 'Do you or have you ever suffered from painful or cold hands or fingers?', option: 'No'},
  {condition: 'Do you ever become breathless on exertion, i.e. climbing stairs?', option: 'No'},
  {condition: 'Do you have any eye problems not corrected by glasses?', option: 'No'},
  {condition: 'Do you have any ear problems, including loss of hearing?', option: 'No'},
  {condition: 'Do you suffer from any sleep disorder or any condition which causes sleeping difficulties ?', option: 'No'},
  {condition: 'Do you drink alcohol? If yes, how many units per week?', option: 'No'},
  {condition: 'Have you had any alcohol related illness in the last 12 months?', option: 'No'},
  {condition: 'Do you smoke? If yes, how many a day?', option: 'No'},
  {condition: 'Have you used any controlled substances in the last 12 months?', option: 'No'},
  {condition: 'Are you taking any medication, incl. herbal remedies, which could cause drowsiness?', option: 'No'},
  {condition: 'Are you aware of any other health factors that may affect your fitness to work?', option: 'No'},
  {condition: 'Do you suffer from diabetes?', option: 'No'},
  {condition: 'Do you or have you suffered from heart or circulatory disorders, chest tightness or wheeziness?', option: 'No'},
  {condition: 'Do you or have you had any stomach or intestinal problems, e.g. ulcer?', option: 'No'},
  {condition: 'Chronic chest disorders (especially if night-time symptoms are troublesome)', option: 'No'},
  {condition: 'Any medical condition requiring medication to a strict timetable', option: 'No'}
];
