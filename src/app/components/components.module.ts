import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchComponent } from './search/search.component';
import { PipeModule } from './../pipe/pipe.module';
import { VideolistComponent } from './videolist/videolist.component';
import { PrintComponent } from './print/print.component';
import { DetailsshowComponent } from './detailsshow/detailsshow.component';
import { NotificationmodelComponent } from './notificationmodel/notificationmodel.component';
import { UsermodelComponent } from './usermodel/usermodel.component';

@NgModule({
  declarations: [
    SearchComponent,
    VideolistComponent,
    PrintComponent,
    DetailsshowComponent,
    NotificationmodelComponent,
    UsermodelComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    PipeModule.forRoot(),
  ],
  exports: [
    SearchComponent,
    VideolistComponent,
    PrintComponent,
    DetailsshowComponent,
    NotificationmodelComponent
  ],
  entryComponents: [UsermodelComponent]
})
export class ComponentsModule { }
