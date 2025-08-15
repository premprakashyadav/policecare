import { Component, OnInit, Input } from '@angular/core';
import { ModalController, ToastController, AlertController } from '@ionic/angular';
import { ProviderService } from '../../services/provider.service';
import { Router } from '@angular/router';
import { ControllersService } from '../../services/controllers.service';
import { PhotoService } from 'src/app/services/photo.service';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-appointment-detail',
  templateUrl: './appointment-detail.page.html',
  styleUrls: ['./appointment-detail.page.scss'],
})

export class AppointmentDetailPage implements OnInit {
  items: any;
  treatment!: string;
  patcontact: any;

  constructor(private modalController: ModalController, private providerSvc: ProviderService,
    public toastCtrl: ToastController, public alertController: AlertController,
    private router: Router, public ctrl: ControllersService,
    public photoService: PhotoService) { }

  @Input()
  public date!: string;
  @Input()
  public time!: string;
  @Input()
  public doctorID!: string;
  @Input()
  public clinicID!: string;
  @Input()
  public patientID!: string;
  @Input()
  public patientEmail!: string;
  @Input()
  public patientName!: string;
  @Input()
  public doctorName!: string;
  @Input() public prescription: any;

 async ngOnInit() {
    this.getTreatment();
    this.getData();
  }

  getData() {
    Preferences.get({key: 'USER_INFO'}).then(data => {
      if(data && data.value != null) {
        const userData = JSON.parse(data.value);
        this.patcontact = userData.patient_identity;
      }
    }, error => {
      console.log(error);
    });
  }

  getTreatment() {
    let postData = JSON.stringify({
      doctorID: this.doctorID
    });

    this.providerSvc.postData('treatment-type.php', postData)
      .subscribe(data => {
        if (data != null) {
          this.items = data;
          console.log(data);
        } else {
          console.log('No Data Available');
        }
      }, error => {
        console.log('Load Failed', error);
      });
  }

  BookAppointment() {
    // this.prescription.push(this.photoService.fileData);
    let dataPost: FormData = new FormData();
    if (this.prescription.length > 0) {
      Array.from(this.prescription)
        .forEach((file: any) => {
          return dataPost.append('inputPrescription[]', file);
        });
    } else {
      dataPost.append('inputPrescription[]', this.prescription)
    }
    dataPost.append('inputPatient', this.patientID);
    dataPost.append('inputDate', this.date);
    dataPost.append('inputTime', this.time);
    dataPost.append('inputTreatment', (this.treatment ? this.treatment : 'Consulting'));
    dataPost.append('inputDoctor', this.doctorID);
    dataPost.append('inputClinic', this.clinicID);
    dataPost.append('inputEmail', this.patientEmail);
    dataPost.append('inputPatientName', this.patientName);
    dataPost.append('inputDoctorName', this.doctorName);
    dataPost.append('inputPatientContact',this.patcontact)
    // dataPost.append('inputPrescription[]', this.prescription)

    this.providerSvc.postData("appointment.php", dataPost).subscribe((res: any) => {
      if (res) {
        this.ctrl.presentLoading();
        this.errorAlert({
          message: res.message
        });
        this.presentToast();
      } else {
        this.errorAlert({
          message: 'Your appointment is not Booked. Please try again'
        });
      }
    }, (error) => {
      this.errorAlert(error);
      this.errorAlert({
        message: 'Somthing went wrong!'
      });
      console.log(error);
    });
  }

  async closeModal() {
    await this.modalController.dismiss();
  }

  async presentToast() {
    const toast = await this.toastCtrl.create({
      header: 'Booked Succesful',
      position: 'top',
      buttons: [
        {
          side: 'start',
          icon: 'checkmark-circle-outline',
          text: 'Booked!',
          handler: () => {
            this.closeModal();
            this.photoService.photos = [];
            this.router.navigate(['/tabs/appointment']);
            console.log('Book Added');
          }
        }, {
          text: 'Done',
          role: 'cancel',
          handler: () => {
            this.closeModal();
            this.photoService.photos = [];
            this.router.navigate(['/tabs/home']);
            console.log('Cancel clicked');
          }
        }
      ]
    });
    toast.present();
  }

  async errorAlert(err: any) {
    const alert = await this.alertController.create({
      header: 'Alert',
      message: err.message,
      buttons: ['OK']
    });

    await alert.present();
  }


}
