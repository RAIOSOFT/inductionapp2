export class Training {
  public document?: Document;
  public docuser?: User;
}

export class User {
  public displayName?: string;
  public uid?: string;
  public cdate?: any;
  public approvedbyuid?: any;
  public approvedbyname?: any;
  public isapproved: boolean;
}

export class Document {
  public title?: string;
  public cdate?: any;
  public exdate?: any;
  public docid?: string;
  public id?: string;
  public creatbyuid?: string;
  public creatbyname?: any;
  public isapproved: boolean;
  public imageURL: any;
}
export class UserDcoument {
  public cdate: any;
  public id: string;
  public amendDt: any;
  public title: string;
  public approvedBy: string;
  public createdBy: string;
  public uid: any;
  public docid: string;
  public status: string;
  public exdate: any;
  public imageURL = [];
}