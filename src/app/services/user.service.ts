import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/database';
import { AngularFirestore } from '@angular/fire/firestore';
import * as firebase from 'firebase/app';
import { first, map } from 'rxjs/operators';
import { AngularFireAuth } from '@angular/fire//auth';
import { Training } from './../shared/interface/training';
import { of } from 'rxjs';
import { DataService } from './data.service';

const USER_DB = 'employeesList';
const INDUCTION_DB = 'inductionDB';
const TICKET_DB = 'Training_ticket';
const DOCUMENTS = 'documents';
const INDUCTION_STATUS = 'induction_status';
const STARTER_DB = 'starter-form';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(
    private aFdb: AngularFireDatabase,
    private db: AngularFirestore,
    private auth: AngularFireAuth,
    private data:DataService
  ) { }

  getUID() {
    return firebase.auth().currentUser.uid;
  }

  getUSER() {
    return firebase.auth().currentUser;
  }

  getName() {
    return firebase.auth().currentUser.displayName;
  }
  convertSnapshotsid<T>(snaps) {
    return <T[]>snaps.map(snap => {
      return {
        id: snap.payload.doc.id,
        ...snap.payload.doc.data()
      };
    });
  }
  convertSnapshots<T>(elements) {
    return elements.map(element => {
      return {
        key: element.key,
        ...element.payload.val()
      };
    }) as T[];
  }


  convertDocshots<T>(snaps) {
    return <T[]>snaps.map(snap => {
      return {
        docid: snap.payload.doc.id,
        ...snap.payload.doc.data()
      };
    });
  }

  addData(data) {
    return new Promise((resolve, reject) => {
      const ref = firebase.firestore().collection(`${INDUCTION_DB}`).doc(this.getUID()).get();
      ref.then((snap) => {
        if (snap.exists) {
          this.updateDate(data)
            .then((res) => {
              resolve(true);
            });
        } else {
          this.insertData(data)
            .then((res) => {
              resolve(true);
            });
        }
      });
    });
  }

  insertData(data) {
    return new Promise((resolve, reject) => {
      this.db
        .collection(`${INDUCTION_DB}`)
        .doc(this.getUID())
        .set(this.createObject(data))
        .then(() => {
          this.updateEmplist(data);
          resolve(true);
        }).catch((err) => reject(err));
    });
  }

  updateDate(data) {
    return new Promise((resolve, reject) => {
      this.db
        .collection(`${INDUCTION_DB}`)
        .doc(this.getUID())
        .update(this.createObject(data))
        .then(() => {
          this.updateEmplist(data);
          resolve(true);
        }).catch((err) => reject(err));
    });
  }

  updateEmplist(data) {
    // @CHANGE since realtime-database below code changed to firestore
    // const ref = firebase.database().ref(USER_DB)
    // .child(this.getUID())
    // @CHANGE since realtime-database below code changed to firestore
    this.db
      .collection(`${INDUCTION_DB}`)
      .doc(this.getUID())
      .update(this.createUserObj(data))
      .then(res => {
        if (data.displayName) {
          this.updateUserProfile(data.displayName);
        }
      });
  }

  updateUserProfile(displayName) {
    firebase.auth().currentUser.updateProfile({
      displayName: displayName,
    });
  }

  async activateUser(user) {
    const ref = this.db.collection('profile-update');
    await ref.add({
      displayName: user.displayName,
      uid: this.getUID,
      email: user.email,
      contactNo: user.contactNo,
      disabled: false,
      isEnabled: true
    });
  }

  createUserObj(data) {
    const obj: any = {};
    if (data.contactNo) { obj.contactNo = data.contactNo; }
    if (data.displayName) { obj.displayName = data.displayName; }
    if (data.firstname) { obj.firstname = data.firstname; }
    if (data.fullname) { obj.fullname = data.fullname; }
    if (data.middlename) { obj.middlename = data.middlename; }
    if (data.surname) { obj.surname = data.surname; }
    if (data.address) { obj.address = data.address; }
    if (data.zipcode) { obj.zipcode = data.zipcode; }
    return obj;
  }

  InductionRoleUpdate(data) {
    if (data.role === 'New Starter') {
      // const ref = firebase.database().ref(USER_DB)
      // .child(this.getUID())
      // .update({role: 'Operative'});
      // data.role = 'Operative';
      // data.jobTitle = 'Operative';
      const q1 = this.db.collection(USER_DB).doc(this.getUID());
      q1.update({ role: 'Operative' });
      this.updateDate(data);
    }
  }

  getDataByID() {
    return this.db.collection(INDUCTION_DB, ref => ref
      .where('uid', '==', this.getUID()))
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }

  getUserByID() {
    return new Promise((resolve) => {
      const ref = this.db.collection(INDUCTION_DB).ref.doc(this.getUID()).get();
      ref.then((snap) => {
        if (snap.exists) {
          resolve(snap.data());
        } else {
          return this.getDataFromEmp(this.getUID())
            .then((obj) => {
              if (obj) {
                resolve(obj);
              }
            });
        }
      });
    });
  }
  getUserByID2(col, id) {
    return new Promise((resolve) => {
      const ref = this.db.collection(col).ref.doc(id).get();
      ref.then((snap) => {
        if (snap.exists) {
          resolve(snap.data());
        }
      });
    });
  }
  getDataFromEmp(uid) {
    return new Promise((resolve) => {
      // const ref = firebase.database()
      // .ref(`employeesList/${uid}`);
      // ref.once('value', (snap) => {
      //   this.insertData(this.mapObject(snap.val()));
      //   resolve(this.mapObject(snap.val()));
      // });
      this.db
        .collection(`employeesList`)
        .doc(uid).get().subscribe((d: any) => {
          this.insertData(this.mapObject(d.data()));
          resolve(this.mapObject(d.data()));
        })
    });
  }

  mapObject(data) {
    const obj: any = {};
    obj.displayName = data.displayName;
    obj.address = data.address;
    obj.contactNo = data.contactNo;
    obj.email = data.email;
    obj.supervisor = data.supervisor;
    if (data.employer) { obj.employer = data.employer; }
    if (data.contractorname) { obj.contractorname = data.contractorname; }
    if (data.zipcode) { obj.zipcode = data.zipcode; }
    return obj;
  }

  getUserName(uid) {
    return new Promise((resolve, reject) => {
      // const ref = firebase.database().ref(USER_DB).child(uid)
      // .once('value', (snap) => {
      //   if (snap.val()) {
      //     resolve(snap.val().displayName);
      //   }
      // });

      const ref = this.db.collection(USER_DB).ref.doc(uid).get();
      ref.then((snap) => {
        if (snap.exists) {
          resolve(snap.data().displayName);
        }
      });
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

  // training document services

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

  updateImage(id, key, obj) {
    const uid = id.toString();
    return new Promise((resolve, reject) => {
      const db = this.db.collection(`${TICKET_DB}`).doc(uid).collection(DOCUMENTS).doc(key)
        ;
      db.update({ imageURL: obj }).then(() => {
        resolve(true);
      }).catch((err) => {
        reject(err);
      });
    });
  }

  updateExpedate(id, key, obj) {
    const uid = id.toString();
    return new Promise((resolve, reject) => {
      const db = this.db.collection(`${TICKET_DB}`).doc(uid).collection(DOCUMENTS).doc(key)
        ;
      db.update({ exdate: obj }).then(() => {
        resolve(true);
      }).catch((err) => {
        reject(err);
      });
    });
  }


  readDoclist() {
    return this.db
      .collection('certificates')
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }

  addImgArr(uid, title, arr) {
    return new Promise((resolve, reject) => {
      const db = this.db.collection(`${INDUCTION_DB}`).doc(uid);
      db.update({ [title]: arr }).then(() => {
        resolve(true);
      }).catch((err) => {
        reject(err);
      });
    });
  }

  changeStatus(objvar) {
    const prop = objvar;
    const id = this.getUID();
    const stRef = firebase.firestore().collection(INDUCTION_STATUS).doc(id).get()
      .then(async doc => {
        if (doc.exists) {
          await this.db.collection(INDUCTION_STATUS).doc(id).update({ [prop]: true });
          this.data.saveFormStatus(true);

        } else {
          let obj: any = {};
          obj[prop] = true;
          obj['uid'] = id;
          await this.db.collection(INDUCTION_STATUS).doc(id).set(obj);
          this.data.saveFormStatus(true);

        }
      });
  }

  getStatus() {
    // return of(1).pipe();
    return this.db.collection(INDUCTION_STATUS, ref => ref
      .where('uid', '==', this.getUID()))
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }

  userList(text) {


    return this.db.collection(USER_DB,
      (ref) => ref
        .orderBy('displayName')
        .startAt(text.toUpperCase())
        .endAt(text.toLowerCase() + '\uf8ff'))
      .snapshotChanges()
      .pipe(map(this.convertSnapshotsid));
  }
  getUsers() {
    // return this.aFdb.list('employeesList')
    // .snapshotChanges()
    // .pipe(map(this.convertSnapshots));

    return this.db.collection('employeesList', ref => ref)
      .snapshotChanges()
      .pipe(map(this.convertDocshots));
  }
  updateStataus(item, id) {
    return new Promise((resolve, reject) => {
      this.db.collection(STARTER_DB).doc(id)

        .update(this.createObject(item))
        .then(_ => {
          resolve(true);
        }).catch((err) => reject(err));
    });
  }
  addItem(item) {
    return new Promise((resolve, reject) => {
      this.db
        .collection('Inductioncertificates')
        .add(this.createObject(item))
        .then(() => {
          resolve(true);
        }).catch((err) => reject(err));
    });
  }

  async completeStatus(item: any) {
    const ref = this.db.collection('induction-complete');
    // await ref.add(item);
    const q1 = await ref.add(item);
  }
  getDepoList() {
    return this.db.collection('depot')
      .snapshotChanges()
      .pipe(map(this.convertSnapshotsid));
  }
  async fsSetData(col: string, item: any, doc: any) {
    // console.log(doc)
    const uid = this.getUID();
    const ref = this.db.collection(col);
    await ref.doc(uid).set({
      uid: uid,
      displayName: item.displayName,
      pdfurls: doc ? doc : [],
      cdate: new Date().getTime()
    });
  }
}
