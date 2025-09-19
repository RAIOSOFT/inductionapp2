import { Injectable } from '@angular/core';
import * as firebase from 'firebase/app';
import { Upload } from './../shared/interface/upload';

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  questStorage = firebase.storage();

  constructor() { }

  uploadUserSignature(base64Img) {
    const promise = new Promise((resolve, reject) => {
      const binary = window.atob(base64Img.split(',')[1]);
      const array = [];

        for (let i = 0; i < binary.length; i++) {
          array.push(binary.charCodeAt(i));
        }
        const cameraImage = new Blob([new Uint8Array(array)], {type: 'image/jpeg'});
        const filename   = 'img' + new Date().getTime();
        const imageStore =  this.questStorage.ref(`/signatureImg`).child(filename);

        imageStore.put(cameraImage).then((res) => {
          this.questStorage.ref(`/signatureImg`).child(filename).getDownloadURL().then((url) => {
            resolve(url);
          });
        }).catch((err) => {
          reject(err);
        });
    });
    return promise;
  }

  pushUpload(upload: Upload, progress: { percentage: number }, imgfolder) {
   return new Promise((resolve, rejcet) => {
    const storageRef = firebase.storage().ref();
    const secondName = new Date().getTime();
    const uploadTask = storageRef.child(`${imgfolder}/${secondName}_${upload.file.name}`).put(upload.file);

      uploadTask.on(firebase.storage.TaskEvent.STATE_CHANGED,
        (snapshot) =>  {
          // upload in progress
          const snap = snapshot as firebase.storage.UploadTaskSnapshot;
          progress.percentage = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
        },
        (error) => {
          // upload failed
          console.error(error);
          alert('Make sure, per upload size to 3mb');
        },
        () => {
          // upload success
          uploadTask.snapshot.ref.getDownloadURL().then(downloadURL => {
            // console.log('File available at', downloadURL);

            resolve(downloadURL);
            upload.url = downloadURL;
            upload.name = upload.file.name;
          });
        }
      );
    });
  }
}
