
export class Upload {

  key: string;
  name: string;
  url: string;
  status?: string;
  cdate?: any;
  file: File;

  constructor(file: File) {
      this.file = file;
  }
}
