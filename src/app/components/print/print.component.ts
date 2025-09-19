import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { UserService } from './../../services/user.service';
import { DataService } from './../../services/data.service';
import { InductionSec1 } from './../../shared/interface/indsec1';
import { InductionSec2 } from './../../shared/interface/indsec2';
import { InductionSec3 } from './../../shared/interface/indsec3';
import { InductionSec4 } from './../../shared/interface/indsec4';
import { InductionSec5 } from './../../shared/interface/indsec5';
import { InductionSec6 } from './../../shared/interface/indsec6';
import { InductionAgreement } from './../../shared/interface/indAgreement';
import { Pform } from './../../shared/interface/pform';
import { HealthMonitoring } from './../../shared/interface/healthMonitoring';
import { Training, Document, User, UserDcoument } from './../../shared/interface/training';
import { DrugForm } from './../../shared/interface/drugform';
import { Router, ActivatedRoute } from '@angular/router';
import { TrainingService } from './../../services/training.service';

@Component({
  selector: 'app-print',
  templateUrl: './print.component.html',
  styleUrls: ['./print.component.scss']
})
export class PrintComponent implements OnInit {
  // @ViewChild('divheight', {static: false}) height: any;

  inductionsec1: InductionSec1;
  inductionsec2: InductionSec2;
  inductionsec3: InductionSec3;
  inductionsec4: InductionSec4;
  inductionsec5: InductionSec5;
  inductionsec6: InductionSec6;
  pform: Pform;
  inductionAgreement: InductionAgreement;
  healthmonitoring: HealthMonitoring;
  training: Training;
  drugform: DrugForm;

  userdocs = [];
  uid: string;
  fulldata: any;
  section1: any;
  section2:  any;
  section3: any;
  section4: any;
  section5: any;
  pageurl: any;
  supervisorName: string;
  inductionName: string;
  otherEthnicityLabel: any;
  constructor(
    private userService: UserService,
    private data: DataService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private trainingService: TrainingService
  ) {
    this.uid  = this.userService.getUID();
  }

  ngOnInit() {
    this.getData();
      this.data.urldata.subscribe(message => {
           if (message === 'printall') {
                this.pageurl = message;
                window.print();
            } else {
            this.pageurl = message;
           }
        });

    this.inductionsec1 = new InductionSec1();
    this.inductionsec2 = new InductionSec2();
    this.inductionsec3 = new InductionSec3();
    this.inductionsec4 = new InductionSec4();
    this.inductionsec5 = new InductionSec5();
    this.inductionsec6 = new InductionSec6();
    this.pform = new Pform();
    this.inductionAgreement = new InductionAgreement();
    this.healthmonitoring = new HealthMonitoring();
    this.training = new Training();
    this.training.document = new Document();
    this.training.docuser = new User();
    this.drugform = new DrugForm();
  }

  getData() {
    this.getUserDocu();
    this.userService.getUserByID()
    .then((data: any) => {
      if (data) {
        this.fulldata = data;
        this.inductionsec1 = data;
        this.inductionsec2 = data;
        this.inductionsec3 = data;
        this.inductionsec4 = data;
        this.inductionsec5 = data;
        this.inductionsec6 = data;
        this.pform = data;
        this.inductionAgreement = data;
        this.healthmonitoring = data;
        this.drugform = data;
        this.getEthinicityLabel();
        if (this.inductionsec1.supervisor) { this.getSupervisor(this.inductionsec1.supervisor); }
      //   this.section1=[
      //      {details: 'Date',answ: this.inductionsec1.cdate},
      //      {details: 'Employed by', answ : this.inductionsec1.contractorname},
      //      {details: 'Line Manager / Supervisor', answ : this.inductionsec1.supervisor},
      //      {details: 'Induction Provided by ', answ : this.inductionsec1.inductionbyname},
      //      {details: 'Trade / occupation ', answ : this.inductionsec1.role},
      //      {details: 'Title ', answ : this.inductionsec1.title},
      //      {details: 'Surname', answ : this.inductionsec1.surname},
      //      {details: 'First Name', answ : this.inductionsec1.firstname},
      //      {details: 'Middle Name(s)', answ : this.inductionsec1.middlename},
      //      {details: 'Address', answ : this.inductionsec1.address},
      //      {details: 'Post Code', answ : this.inductionsec1.postcode},
      //      {details: 'Contact number', answ : this.inductionsec1.postcode},
      //      {details: 'Email Address', answ : this.inductionsec1.email},
      //      {details: 'Marital Status', answ : this.inductionsec1.maritalstatus},
      //      {details: 'Sex', answ : this.inductionsec1.sex}
      //   ]
      //   this.section2=[
      //     {details: 'Bank A/C Number',answ: this.inductionsec1.cdate},
      //     {details: 'Sort code', answ : this.inductionsec1.contractorname},
      //     {details: 'A/C Name', answ : this.inductionsec1.supervisor},
      //     {details: 'Bank Name ', answ : this.inductionsec1.inductionbyname},
      //  ]

        if (data.cdate) { this.fulldata.cdate = new Date().getTime(); }
      }
    }, err => console.log(err));

  }
  getEthinicityLabel () {
    if (this.inductionsec5.ethnicity === 'White') {
      this.otherEthnicityLabel = 'Any other white background, please state';
  }
  if (this.inductionsec5.ethnicity === 'Mixed/multiple ethnic groups') {

      this.otherEthnicityLabel = 'Any other mixed background, please state';
  }
  if (this.inductionsec5.ethnicity === 'Asian/Asian British') {

     this.otherEthnicityLabel = 'Any other Asian background, please write in';
  }
  if (this.inductionsec5.ethnicity === 'Black/ African/ Caribbean/ Black British') {

      this.otherEthnicityLabel = 'Any other Black/African/Caribbean background, please state';
  }
  if (this.inductionsec5.ethnicity === 'Other ethnic group') {

      this.otherEthnicityLabel = 'Any other ethnic group, please state';
  }
}
  // loaduserDocs() {
  //   this.userService.orderbyUid(this.uid)
  //   .then((data: any) => {
  //     this.userdocs = data;
  //   }, err => console.error(err));
  // }
  getUserDocu() {
    this.userService.orderbyUid(this.uid)
    .then((data: any) => {
      this.userdocs = data;
    });
  }
  getEmployer(val) {
    let text: string;
    if (val === 'Employee') {
      text = 'MH Employee';
    } else if (val === 'Subcontract') {
      text = `Subcontractor/others, ( ${this.inductionsec1.contractorname} )`;
    }
    return text;
  }

  getSupervisor(uid) {
    this.userService.getUserName(uid)
    .then((res: any) => {
      this.supervisorName = res;
      if (this.inductionsec1.inductionBy) { this.inductionBY(this.inductionsec1.inductionBy); }
    });
  }

  inductionBY(uid) {
    this.userService.getUserName(uid)
    .then((res: any) => {
      this.inductionName = res;
    });
  }

}
