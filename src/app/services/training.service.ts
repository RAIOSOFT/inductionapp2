import { Injectable } from '@angular/core';
import * as firebase from 'firebase/app';
import { AngularFirestore } from '@angular/fire/firestore';
import { map, first, flatMap } from 'rxjs/operators';
import { combineLatest } from 'rxjs';
import { UserDcoument, Training } from './../shared/interface/training';

interface DocWithId {
  id: string;
}

const TICKET_DB = 'Training_ticket';
const DOCUMENTS = 'documents';
const setting = 'settings/roles/Training';
const TRAINING_TABLE = 'Training_Table';

@Injectable({
  providedIn: 'root'
})
export class TrainingService {

  constructor(
    private db: AngularFirestore,
  ) { }


  addCertificate(item: UserDcoument) {
    return new Promise((resolve) => {
      this.db.collection(TRAINING_TABLE)
      .add({
        cdtae: item.cdate,
        createdBy: item.createdBy,
        docid: item.docid,
        exdate: item.exdate,
        status: 'Approved',
        title: item.title,
        uid: item.uid,
        imageURL: item.imageURL
      }).then((res) => {
        resolve(res.id);
      });
    });
  }

  updateCertificate(item: UserDcoument, id: string) {
    return this.db.collection(TRAINING_TABLE)
    .doc(id)
    .update({
      createdBy: item.createdBy,
      amendDt: item.amendDt,
      exdate: item.exdate,
      imageURL: item.imageURL
    });
  }

  userDocByID(id) {
    return this.db.doc<any>(`${TRAINING_TABLE}/${id}`).valueChanges();
  }

  getAllCertificate() {
    return this.db.collection(TRAINING_TABLE)
    .snapshotChanges()
    .pipe(map(this.convertDocshots));
  }

  certificateByStatus(status) {
    return this.db.collection(TRAINING_TABLE, ref => ref
      .where('status', '==', status))
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }

  documentsByUser(uid) {
    return this.db.collection(TRAINING_TABLE, ref => ref
      .where('uid', '==', uid))
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }

  documentObj(uid, docid) {
    return new Promise((resolve) => {
      const tab = firebase.firestore().collection(TRAINING_TABLE);
      let item: any;
       tab.where('uid', '==', uid)
       .where('docid', '==', docid).get()
      .then((snapshot) => {
        if (snapshot.size !== 0) {
          snapshot.forEach(doc => {
            item = doc.data();
            item.id = doc.id;
           resolve(item);
          });
        } else {
          resolve(false);
        }
      });
    });
  }

  down() {
    var storageRef = firebase.storage().ref('folderName/file.jpg');
storageRef.getDownloadURL().then(function(url) {
});
  }


  usersByDocument(docid) {
    return this.db.collection(TRAINING_TABLE, ref => ref
      .where('docid', '==', docid))
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }

  createDoc(doc: Training, uid: string) {
    const docID = doc.document.docid.toString();
    return new Promise((resolve, reject) => {
      const db = this.db.collection(`${TICKET_DB}`).doc(uid);
      db.set(this.createObject(doc.docuser))
      .then(() => {
        db.collection(DOCUMENTS)
        .doc(docID)
        .set(this.createObject(doc.document))
        .then(() => {
          resolve(true);
        }).catch((err) => reject(err));
      }).catch((err) => reject(err));
    });
  }

  // updateImage(id, key, obj) {
  //   const uid = id.toString();
  //   const promise = new Promise((resolve, reject) => {
  //     const db = this.db.collection(`${TICKET_DB}`).doc(uid).collection(DOCUMENTS).doc(key);
  //     db.update({imageURL: obj}).then(() => {
  //       resolve(true);
  //     }).catch((err) => {
  //       reject(err);
  //     });
  //   });
  //   return promise;
  // }

  // onUpdateDoc(docID, doc: Certificates) {
  //   return new Promise((resolve, reject) => {
  //     this.db.collection(`${TICKET_DB}`)
  //     .doc(docID)
  //     .update(doc)
  //     .then(() => {
  //       resolve(true);
  //     }).catch((err) => reject(err));
  //   });
  // }

  getDocById(docID) {
    return new Promise((resolve, reject) => {
      this.db.collection(`${TICKET_DB}`)
      .doc(docID)
      .valueChanges()
      .subscribe((data) => {
        resolve(data);
      }, err => reject(err));
    });
  }

  onRemoveDoc(uid, docID) {
    const id = docID.toString();
    return new Promise((resolve, reject) => {
      this.db.collection(`${TICKET_DB}`)
      .doc(uid).collection(`${DOCUMENTS}`)
      .doc(id)
      .delete()
      .then(() => {
        resolve(true);
      }).catch((err) => reject(err));
    });
  }

  // readDoclist() {
  //   return new Promise ((resolve, reject) => {
  //     this.db.collection(`certificates`)
  //     .valueChanges()
  //     .subscribe((data) => {
  //       resolve(data);
  //     }, err => reject(err));
  //   });
  // }
  addItem(item) {
    return new Promise((resolve, reject) => {
      this.db
      .collection('certificates')
      .add(this.createObject(item))
      .then(() => {
        resolve(true);
      }).catch((err) => reject(err));
    });
  }

  updateItem(key, item) {
    return new Promise((resolve, reject) => {
      this.db
      .collection('certificates').doc(key)
      .update(this.createObject(item))
      .then(() => {
        resolve(true);
      }).catch((err) => reject(err));
    });
  }

  readDoclist () {
    return this.db
      .collection('certificates')
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }

  deleteItem(code) {
    const id = code.toString();
    return new Promise ((resolve, reject) => {
      const ref = this.db.collection('certificates');
       ref.doc(id).delete()
       .then(() => {
         resolve(true);
       }, err => reject(err));
    });
  }

  convertDocshots<T>(snaps) {
    return <T[]>snaps.map(snap => {
      return {
        id: snap.payload.doc.id,
        ...snap.payload.doc.data()
      };
    });
  }

  orderbyUid(uid) {
    return new Promise((resolve, reject) => {
      const ref = this.db.collection(`${TICKET_DB}`);
      ref.doc(uid)
      .collection(`${DOCUMENTS}`)
      .valueChanges().pipe(first())
      .subscribe((data) => {
        resolve(data);
      }, err => {
        reject(err);
      });
    });
  }

  convertSnapshots<T>(snaps) {
    return <T[]>snaps.map(snap => {
      return {
        id: snap.payload.doc.id,
        ...snap.payload.doc.data()
      };
    });
  }

  getDocumentsWithSubcollection<T extends DocWithId>(
  ) {
    return this.db
      .collection(TICKET_DB)
      .snapshotChanges()
      .pipe(
        map(this.convertSnapshots),
        map((users: T[]) =>
          users.map(user => {
            return this.db
             .collection(`${TICKET_DB}/${user.id}/${DOCUMENTS}`)
              .snapshotChanges()
              .pipe(
                map(this.convertSnapshots),
                map(documents =>
                  Object.assign(user, { documents })
                )
              );
            })
          ),
        flatMap(combined => combineLatest(combined))
      );
  }


  getusers<T extends DocWithId>(itemID: string) {
    return this.db
      .collection(TICKET_DB, ref => ref.where('docarray', 'array-contains', itemID))
      .snapshotChanges()
      .pipe(
        map(this.convertSnapshots),
        map((users: T[]) =>
          users.map(user => {
            return this.db
             .collection(`${TICKET_DB}/${user.id}/${DOCUMENTS}`)
              .valueChanges()
              .pipe(
                map(documents =>
                  Object.assign(user, { document: this.getobj(documents, itemID) })
                )
              );
          })
        ),
        flatMap(combined => combineLatest(combined))
      );
  }

  getobj(arr, id) {
    const document = {};
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].docid === id) {
        document['cdate']  = arr[i].cdate;
        document['exdate'] = arr[i].exdate;
        document['title']  = arr[i].title;
      }
    }
    return document;
  }

  getbyitem<T extends DocWithId>(itemid: string) {
    return this.db.collection('Docholders')
    .doc(itemid).
    collection('employees')
    .snapshotChanges()
    .pipe(
      map(this.convertSnapshots),
      map((users: T[]) =>
        users.map(user => {
          return this.db
           .collection(`${TICKET_DB}/${user.id}/${DOCUMENTS}`)
            .valueChanges()
            .pipe(
              map(documents =>
                Object.assign(user, { document: this.getobj(documents, itemid) })
              )
            );
        })
      ),
      flatMap(combined => combineLatest(combined))
    );
  }

  documentHoldingUsers(itemid) {
    return new Promise ((resolve) => {
      const arr = [];
      this.db.collection('Docholders')
      .doc(itemid)
      .collection('employees')
      .snapshotChanges()
      .subscribe((data) => {
        data.forEach(element => {
          let obj: any = {};
          obj = element.payload.doc.data();
          obj.id = element.payload.doc.id;
          arr.push(obj);
        });
        resolve(arr);
      });
    });
  }

  addTrainingDoc() { //NO ONE IS USING THIS FUNCTION
    // @CHANGE since realtime-database
    return new Promise((resolve, reject) => {
      const ref = firebase.database().ref();
    });
  }

  createObject(newobj) {
    const obj = {};
    for (const k in newobj) {
      if (newobj[k] !== undefined) {
        obj[k] = newobj[k];
      }
    }
    return obj;
  }

  initilizeDoc(document) {
    const ref = this.db.collection(`certificates`).doc(document.docid);
    ref.set(this.createObject(document));
  }

  removeDc(uid: string, docid: string ) {
    return new Promise ((resolve, reject) => {
      this.db.collection(`${TICKET_DB}`)
      .doc(uid).collection(`documents`)
      .doc(docid)
      .delete()
      .then(() => {
        resolve(true);
      }).catch((err) => reject(err));
    });
  }

  async removeUserDoc(id) {
    await this.db.collection(TRAINING_TABLE).doc(id).delete();
  }

  accetpDoc(uid: string, docid: string, doc: Training) {
    return new Promise ((resolve, reject) => {
      const db = this.db.collection('Docholders').doc(docid);
      db.set(this.createObject(doc.document))
      .then(() => {
        db.collection(`employees`)
        .doc(uid)
        .set(this.createObject(doc.docuser))
        .then(() => {
          this.acceptToTktDB(uid, docid)
          .then(() => {
            resolve(true);
          }).catch((err) => reject(err));
        }).catch((err) => reject(err));
      }).catch((err) => reject(err));
    });
  }

  acceptToTktDB(uID: string, dID: string) {
    return new Promise ((resolve, reject) => {
      this.db.collection(`${TICKET_DB}`)
      .doc(uID).collection(`${DOCUMENTS}`)
      .doc(dID)
      .update({isapproved: true})
      .then(() => {
       resolve(true);
      }).catch((err) => reject(err));
    });
  }

  onRemoveAcesRole(key) {//NO ONE IS USING THIS FUNCTION
    // @CHANGE since realtime-database
    return new Promise((resolve, reject) => {
      const ref = firebase.database().ref(`${setting}`);
      ref.once('value', (snap) => {
        if (snap.hasChild(key)) {
          ref.child(key)
          .remove()
          .then(() => {
            resolve(true);
          });
        } else {
          resolve(true);
        }
      }).catch((err) => reject(err));
    });
  }

  updateExpedate(id, date) {
    return this.db.collection(TRAINING_TABLE)
    .doc(id)
    .update({
      exdate: date,
    });
  }
  updateImage(id, url) {
    return this.db.collection(TRAINING_TABLE)
    .doc(id)
    .update({
      imageURL: url,
    });
  }
}
