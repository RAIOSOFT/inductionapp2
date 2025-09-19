import { Component, OnDestroy, Inject, ViewChild, ChangeDetectorRef } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { navItems } from '../../_nav';
import { UserService } from './../../services/user.service';
import { UtilityService } from './../../services/utility.service';
import { Employers } from './../../../assets/data/employer';
import { DataService } from './../../services/data.service';
import { AuthService } from './../../auth/auth.service';
import { Router } from '@angular/router';
import { InductionSec1 } from './../../shared/interface/indsec1';
import { NotificationService } from './../../services/notification.service';
import { ModalDirective } from 'ngx-bootstrap/modal';

// import { database } from 'firebase';

// const ADMIN_TAB = { name: 'Drug and Alcohol Test', url: '/drugs&alcohol/section1', variant: 'drugs', status: false};

@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss']
})
export class DefaultLayoutComponent implements OnDestroy {
  @ViewChild('myModal', { static: true }) public myModal: ModalDirective;
  @ViewChild('successModal', { static: true }) public successModal: ModalDirective;
  navItems = new Array();
  public sidebarMinimized = true;
  private changes: MutationObserver;
  public element: HTMLElement;
  employer = Employers;
  public searchText: string;
  public name: any;
  navnames: string = '';
  userkey: string;
  plandetail: any;
  completeStatus: boolean = false;
  falsearray: any = [];
  starter: any;
  confirmationcode: any;
  valid: any = false;
  users: any;
  inductionbyname: any;
  userdocs: any;
  trainingdocarray = [];
  uid: any;
  items = [];
  employeesearch = true;
  disabled: any;
  constructor(
    public utilityService: UtilityService,
    private userService: UserService,
    public data: DataService,
    private authSrvc: AuthService,
    private router: Router,
    private notify: NotificationService,
    private cdRef: ChangeDetectorRef,
    @Inject(DOCUMENT) _document?: any) {

    this.navItems = navItems;
    this.changes = new MutationObserver(_ => {
      this.sidebarMinimized = _document.body.classList.contains('sidebar-minimized');
    });
    // this.getInductionStatus();
    this.loadNavNames();
    this.planDetail();
    this.getStatus();
    this.usersList();
    this.uid = this.userService.getUID();
    this.starter = new InductionSec1;
    // window.location.href = 'https://marlboroughquest-uk-inductionapp.web.app'

    // this.authSrvc.isAdmin$.subscribe((status) => {
    //   const log = this.navItems.find((item) => item.variant === 'drugs');
    //   if (status && !log) {
    //     console.log(status)
    //     this.navItems.push(ADMIN_TAB);
    //   }
    // });
  }

  ngOnInit() {
    this.getInductionStatus();

    this.subscribeToFormCompletionStatus();
  }
  subscribeToFormCompletionStatus() {
    this.data.checkformcompletiontion$.subscribe((res) => {
      if (res) {
        this.getInductionStatus();
      }
    })
  }
  ngOnDestroy(): void {
    this.changes.disconnect();
  }
  getStatus() {
    this.userService.getUserByID()
      .then((obj: InductionSec1) => {
        // console.log(obj, 'myobj');
        this.starter = obj;
        this.getSupervisor(this.starter.supervisor);
        this.getSuperviormail(this.starter.supervisor);
        if (!this.starter.jobTitle) {
          this.userService.getUserByID2('employeesList', this.userService.getUID()).then((d: any) => {
            if (d) {
              if (d.jobTitle) {
                this.starter.jobTitle = d.jobTitle;
              }
            }
          });
        }
        if (!this.starter.workBase) {
          this.userService.getUserByID2('employeesList', this.userService.getUID()).then((d: any) => {
            if (d) {
              if (d.workBase) {
                this.starter.workBase = d.workBase;
              }
            }
          });
        }
        this.getDepot();
      });

  }
  usersList() {
    this.userService.getUsers()
      .subscribe((data) => {
        this.users = data;
      });
  }
  getInductionStatus() {
    this.falsearray = [];
    this.navItems = navItems;
    // setTimeout(() => {
    this.userService.getStatus()
      .subscribe((data: any) => {
        if (data) {
          const dataobj = data[0];
          for (let i = 0; i < this.navItems.length; i++) {
            for (const key in dataobj) {
              if (this.navItems[i].variant === key) {
                this.navItems[i].status = dataobj[key];
              }
            }
            if (this.navItems[i].status === false) {
              this.falsearray.push(this.navItems[i]);
              console.log(this.falsearray, 'array');

            }

          }
          this.completeStatus = this.falsearray.length === 0;
          console.log(this.completeStatus, 'array');

        }
      });
    // }, 1000);

  }

  print() {
    this.data.getUrl('printall');
    // window.print();

  }

  // getuser(uid) {
  //   this.userService.getUserName(uid)
  //   .then((res: any) => {
  //     console.log(res)
  //     this.starter.inductionconductedbyname = res;
  //   });
  // }
  loadNavNames() {
    // this.navnames = sessionStorage.getItem('navname');
    this.data.urldata.subscribe(urls => {
      if (!urls) return;
      if (urls === '/personel/section1') {
        this.navnames = 'PERSONAL DETAILS';
      }
      if (urls === '/personel/section2') {
        this.navnames = 'BANK DETAILS ';
      }
      if (urls === '/personel/section3') {
        this.navnames = 'ENTITLEMENT FOR WORK IN UK';
      }
      if (urls === '/personel/section4') {
        this.navnames = 'NEXT OF KIN DETAILS';
      }
      if (urls === '/personel/section5') {
        this.navnames = 'Equal Opportunities Monitoring Form';
      }
      if (urls === '/personel/section6') {
        this.navnames = 'REFERENCE';
      }
      if (urls === '/p45form/section1') {
        this.navnames = 'P45 FORM';
      }
      if (urls === '/agreement/work') {
        this.navnames = 'OPT-OUT Agreement';
      }
      if (urls === '/health/section1') {
        this.navnames = 'Health Monitoring Form';
      }
      if (urls === '/traininganalysis/section1') {
        this.navnames = 'Training Certificate';
      }
      if (urls === '/drugs&alcohol/section1') {
        this.navnames = 'Drug and Alcohol Test';
      }
      if (urls === '/inductionvideo/workflow') {
        this.navnames = 'Induction Video';
      }
      if (urls === '/contractfile/section1') {
        this.navnames = 'contractfile';
      }
      if (urls === '/criminalconviction/section1') {
        this.navnames = 'Criminal Convictions Form';
      }
      this.cdRef.detectChanges();
      if (!this.navnames) {
        this.navnames = 'N/A'
      }
    });

  }
  planDetail() {
    this.data.plandata.subscribe(message => {
      this.plandetail = message;
    });


  }
  questNavigation() {
    this.successModal.hide();
    window.location.href = 'https://marlboroughquest-uk.web.app';
  }
  statusUpdate() {
    this.starter.status = 'Filled and completed';
    if (!this.starter.inductioncompletetime) {
      this.starter.inductioncompletetime = new Date().getTime();
    }
    this.starter.lastediteddate = new Date().getTime();
    this.loaduserDocs();
    this.utilityService.startSpinner();
    this.userService.addData(this.starter)
      .then(() => {
        this.updateComplte();
        this.utilityService.endSpinner();
        this.myModal.hide();
        this.successModal.show();
        // this.router.navigateByUrl('/inductioncertificate');
        this.getStatus();
      });
  }

  navigatetocertificate() {
    this.successModal.hide();
    this.router.navigateByUrl('/inductioncertificate');
  }
  loaduserDocs() {
    this.userService.orderbyUid(this.uid)
      .then((data: any) => {
        this.userdocs = data;
        for (const doc of this.userdocs) {
          if (doc.imageURL) {
            this.trainingdocarray.push(doc.imageURL[0]);
          }

        }
      }, err => console.error(err));
  }
  updateComplte() {
    const data: any = {};
    data.uid = this.userService.getUID();
    data.displayName = this.starter.displayName;
    data.surname = this.starter.surname ? this.starter.surname : '';
    data.employer = this.starter.employer ? this.starter.employer : '';
    data.cdate = new Date().getTime();
    data.supervisor = this.starter.supervisorname;
    data.supervisoruid = this.starter.supervisor;
    data.supervisormail = this.starter.supervisormail;
    if (this.starter.jobTitle) {
      data.jobTitle = this.starter.jobTitle;
    }
    if (this.starter.workBasename) {
      data.workBase = this.starter.workBasename;
    }
    this.userService.InductionRoleUpdate(this.starter);
    this.userService.completeStatus(data);
    this.updateInductionDoc();
  }
  getDepot() {
    this.userService.getDepoList()
      .subscribe((data: any) => {
        const depotarray = data;
        const depo = depotarray.find((d: any) => d.id === this.starter.workBase);
        this.starter.workBasename = depo && depo.name ? depo.name : '';
      });
  }
  getSupervisor(uid) {
    this.userService.getUserName(uid)
      .then((res: any) => {
        this.starter.supervisorname = res;
      });
  }
  getSuperviormail(uid) {
    this.userService.getUserByID2('employeesList', uid).then((da: any) => {
      if (da) {
        this.starter.supervisormail = da.email;
      }
    });
  }
  updateInductionDoc() {
    if (this.trainingdocarray && this.trainingdocarray.length !== 0) {
      this.userService.fsSetData('Induction-Docus', this.starter, this.trainingdocarray);
    }
  }

  tryLogout() {
    if (window.confirm('Are you sure you want to Logout?')) {
      this.authSrvc.logout();
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  }
  // subhash code
  nameSelector(name, url) {
    this.data.getUrl(name);
    sessionStorage.setItem('navname', name);
    this.navnames = name;
    // this.getInductionStatus();
    //     if (sessionStorage.getItem('docCheck')) {
    //       this.disabled = true;
    // }
  }
  // printPage(val) {
  //   this.data.getUrl(val);
  // }
  checkcode(code) {
    if (code.toLowerCase() === 'quest123') {
      this.valid = true;
    } else {
      this.valid = false;
    }
  }
  async onChangeWord(e) {
    this.items = [];
    const searchWord = e;
    if (!searchWord || searchWord.length < 2) {
      this.items = [];
      return;
    } else {
      this.userService.userList(searchWord)
        .subscribe((list) => {
          this.items = list.filter((item: any) => item.isEnabled === true);
        });
    }

  }
  selecteemployee(item) {
    this.starter.inductionconductedbyuid = item.uid;
    this.starter.inductionconductedbyname = item.displayName;
    // this.inductionbyname = item.displayName;
    this.employeesearch = false;
  }
  goback() {
    this.employeesearch = true;
    this.searchText = '';
    this.items = [];
  }
}
