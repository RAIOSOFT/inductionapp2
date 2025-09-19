import { Component, OnInit } from '@angular/core';
import { DataService } from './../../services/data.service';
import { InductionVideo } from './../../shared/interface/inducvideo';
@Component({
  selector: 'app-videolist',
  templateUrl: './videolist.component.html',
  styleUrls: ['./videolist.component.scss']
})
export class VideolistComponent implements OnInit {

  inductionvideo: InductionVideo;

  constructor(
    public data: DataService,
  ) {
    this.inductionvideo = new InductionVideo();
   }

  ngOnInit() {

  }

  click(val) {
    this.data.getvideo(val);
  }
}
