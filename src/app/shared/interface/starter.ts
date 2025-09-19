import { MedicalQtn } from '../../../assets/data/medicalarr';


export class Starter {
  public displayName?: string;
  public surname?: string;
  public firstname?: string;
  public middlename?: string;
  public preferredname?: string;
  public title?: string;
  public othertitledetails?: string;
  public email?: string;
  public contactNo?: number;
  public role: string;
  public maritalstatus: string;
  public gender: string;
  public otherGenderDetails?: string;
  public dob: any;
  public photoURL?: any;
  public insuranceno: string;
  public drivinglicenceno: string;
  public uid?: string;
  public address?: string;
  public cdate?: any;
  public completiondate?: any;
  public supervisor?: string;
  public employer: string;
  public contractorname?: string;
  public employername: string;
  public contractorid?: string;
  public inductionbyname: string;
  public inductionbyuid: string;
  public zipcode?: any;
  public inductionBy?: string;
  public psec1filldt?: any;
  public otherMartialstatus?: any;
  public status?: any;
  public pdfurls?: any;
  public secondaryMail?: any;
  public companyvehicle?: any;
  public accountnumber?: string;
  public sortcode?: string;
  public accountname?: string;
  public bankname?: string;
  public psec2filldt?: any;
  public kinconsent?: any;
  public idprocedure1 = [
    { qtn: 'Passport for British citizen', option: undefined, docUrl: [] },
    { qtn: 'National Passport/ID EEA', option: undefined, docUrl: [] },
    { qtn: 'Travel endorsement documents / Residents Permit', option: undefined, docUrl: [] },
    { qtn: 'Registration Card issued by Home Office', option: undefined, docUrl: [] }
  ];
  public idprocedure2 = [
    { qtn: 'P45 or P60 N.I Card, or Letter from government', option: undefined, docUrl: [] },
    { qtn: 'Full Birth Certificate', option: undefined, docUrl: [] },
    { qtn: 'Certificate of Registration/Naturalization/British citizen', option: undefined, docUrl: [] },
    { qtn: 'Letter from Home Office', option: undefined, docUrl: [] },
    { qtn: 'Work Permit', option: undefined, docUrl: [] }
  ];
  public passportno?: string;
  public nationality?: string;
  public psec3filldt?: any;
  public kinName?: string;
  public relation?: string;
  public kincontactno?: string;
  public kinConsent?: boolean;
  public psec4filldt?: any;
  public isAnyhealthDisability?: string;
  public healthissueDetails?: string;
  public psec5filldt?: any;
  public martialStatus?: string;
  public age?: any;
  public otherage?: any;
  public ethnicity?: any;
  public ethnicityDetail?: any;
  public otherEthnicityDetails?: any;
  public sexualOrientation?: any;
  public otherSexualOrientation?: any;
  public religion?: any;
  public isResponsibilities?: any;
  public otherresponsibilities?: any;
  public otherReligionDetails?: any;
  public otherMartialStatus?: any;
  public refrenceCompanyName?: string;
  public refrenceName?: string;
  public refrenceDesignation?: string;
  public refrenceContactno?: string;
  public refrenceEmail?: string;
  public psec6filldt?: any;
  public pformConsent: boolean;
  public pformSignUrl: string;
  public pformfilldate: any;
  public employeStatment1: string;
  public employeStatment2: string;
  public employeStatment3: string;
  public studentLoanNotfullyPaid: string;
  public studyFinishBeforeApril6: string;
  public studentLoanType: string;
  public studentLoanType2: string;
  public studentLoanType4: string;
  public studentLoanType5: string;
  public isAgreestudentLoanRepayAsperTerm: string;
  public p46formDt?: any;
  public fullname?: string;
  public lastname?: string;
  public formstatus?: string;
  public p46formDoc?: any;
  public emplystartdate?: any;
  public P46formstatus = [
    { qtn: 'Passport for British citizen', option: undefined, docUrl: [] },
  ];
  public purposeofTest?: string;
  public drugConsent1?: boolean;
  public drugConsent2?: boolean;
  public drugConsent3?: boolean;
  public drugTestResult?: string;
  public alcoholBreathResult?: string;
  public alcoholTestResult?: string;
  public alcoholConsent?: string;
  public employeeSignUrl: string;
  public alcoholTestCarriedBy?: string;
  public alcoholTestCarriedSignUrl?: string;
  public drugTestDt?: any;
  public sex: string;
  public testResult?: string;
  public medicalConditions?: any = [];
  public fitnessDescription?: string;
  public fitnessConsent?: boolean;
  public healthDt?: any;
  public workAgreement1?: boolean;
  public agreementDt?: any;
  public agreeSignUrl?: string;
  public inductioncompletetime?: any;
  public lastediteddate?: any;
  public pattern?: any;
  public responsibilities?: any;
  public disability?: any;
  public selectdisability?: any;
  public sexualoriantation?: any;
  public education?: any;
  public schooltype?: any;
  public otherschooltypeDetails?: any;
  public armyserved?: any;
  public opportunityform?: any;
  public isNewHealthQuestion?: any;
  public criminalform?: any;
  public contractviewConform?: any;
  public contractSignUrl?: any;
  public viewConform?: any;
  public videoSignUrl?: any;
}


























export class Newuser {
  public displayName?: string;
  public title?: string;
  public email?: string;
  public secondaryemail?: string;
  public contactNo?: number;
  public joiningDate?: any;
  public role: string;
  public maritalstatus: string;
  public sex: string;
  public dob: any;
  public photoURL?: any;
  public isdisability: string;
  public healthcondition: string;
  public password?: string;
  public insuranceno: string;
  public drivinglicenceno: string;
  public passportno: string;
  public nationality: string;
  public isBritishpassport: string;
  public isNationalpassport: string;
  public isTraveldocument: string;
  public isRegistrationcard: string;
  public isP45: string;
  public isBirthdoc: string;
  public isCertificatereg: string;
  public isHomeofficeletter: string;
  public isWorkpermit: string;
  public uid?: string;
  public note?: string;
  public address?: string;
  public city?: string;
  public zipcode?: string;
  public cdate?: any;
  public completiondate?: any;
  public department?: string;
  public supervisor?: string;
  public employer: string;
  public contractorname?: string;
  public employername: string;
  public contractorid?: string;
  public certificatesarray?: any;
  public idcardno?: number;
  public qrurl?: string;
  public status?: string;
  public linemgr?: User;
  public inductionbyname: string;
  public inductionbyuid: string;
  public bankdetails?: BankDetails;
  public induction: User;
  public relative: Relative;
  public refrence: Refrence;
  public drugs: Drugs;
  public namedetails?: NameDetails;
  public medicalConditions = MedicalQtn;
  public completionlevel: CompletionLevel;
}

export class User {
  public displayName?: string;
  public email?: string;
  public employer?: string;
  public photoURL?: string;
  public role?: string;
  public uid?: string;
  public isCompleted?: boolean;
  public completeddate?: any;
}

export class Relative {
  public name?: string;
  public relation?: string;
  public contact?: string;
}

export class Refrence {
  public companyname?: string;
  public name?: string;
  public role?: string;
  public contact?: number;
  public email?: string;
}

export class Drugs {
  public consent1?: boolean;
  public consent2?: boolean;
  public consent3?: boolean;
  public consent4?: boolean;
  public testpurpose?: string;
  public result?: string;
  public testresult?: string;
  public signature?: string;
  public testcarriedby?: string;
  public empsignature?: string;
  public subjectconsent?: boolean;

}

export class BankDetails {
  public bankname?: string;
  public accountname?: string;
  public accountnumber?: string;
  public sortcode?: string;
}

export class NameDetails {
  public lastname?: string;
  public surname?: string;
  public firstname?: string;
  public middlename?: string;
}


export class CompletionLevel {
  public psec1?: boolean;
  public psec2?: boolean;
  public psec3?: boolean;
  public psec4?: boolean;
  public psec5?: boolean;
  public psec6?: boolean;
  public formsec1?: boolean;
  public optsec1?: boolean;
  public healthsec1?: boolean;
  public trainingsec1?: boolean;
  public drugsec1?: boolean;
  public vidsec1?: boolean;
}

export class Datas {
  public contract?: string;
  public linemanager?: string;
  public inductionprovider?: string;
}
