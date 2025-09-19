import { Component, OnInit , Output, EventEmitter } from '@angular/core';
import { Newuser, Datas } from './../../shared/interface/indsec1';
import { UserService } from './../../services/user.service';
import { Employers } from './../../../assets/data/employer';
import { DataService } from './../../services/data.service';
@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})


export class SearchComponent implements OnInit {
  @Output() isclicked = new EventEmitter();


  employer = Employers;
  managers = [];

  public searchText: string;
  newuser: Newuser;
  namedata: Datas;
  events: any;
  div1: boolean = true;
  div2: boolean = false;
  constructor(
    private userService: UserService,
    private data: DataService
  ) { }

  ngOnInit() {
    // this.data.currentEvents.subscribe(events => {
    //   this.events = events
    //   this.isclicked.emit(this.events)
    //   if(this.events=='Employed by'){
    //     this.div2=true

    //   }
    //   if(this.events=='Line Manager / Supervisor'){
    //     this.div2=true
    //   }
    //   if(this.events=='Induction Provided by'){
    //     this.div2=true
    //   }
    // })



  }
  // select1(data){

  //   this.div2=false

  //   this.data.getEmployer(data)


  // }
  // select2(data){
  //   this.div2=false
  //   this.data.getLinemanger(data)

  // }
  // select3(data){
  //   this.div2=false
  //   this.data.getProvider(data)

  // }

  // sortByorder(a, b) {
  //   if (a.displayName < b.displayName) { return -1; }
  //   if (a.displayName > b.displayName) { return 1; }
  //   return 0;
  // }




}
