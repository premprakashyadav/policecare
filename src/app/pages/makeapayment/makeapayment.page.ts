import { Component, OnInit } from '@angular/core';
import { Checkout } from 'capacitor-razorpay';
import { AlertController } from '@ionic/angular';
import { Preferences } from '@capacitor/preferences';
@Component({
  selector: 'app-makeapayment',
  templateUrl: './makeapayment.page.html',
  styleUrls: ['./makeapayment.page.scss'],
})
export class MakeapaymentPage implements OnInit {
  email!: any;
  rzp1!: any;
  userDetails!: any;
  currentImage = null;
  regData: any = { name: '', mobile: '', address: '', email: '', amount: null };
  constructor(private alertController: AlertController) { }

  ngOnInit() {
    this.getData();
  }

  getData() {
    Preferences.get({ key: 'USER_INFO' }).then(data => {
      if (data && data.value != null) {
        this.userDetails = JSON.parse(data.value);
        this.regData.name = this.userDetails.patient_firstname;
        this.regData.email = this.userDetails.patient_email;
        this.regData.mobile = this.userDetails.patient_identity;
      }
    }, error => {
      console.log(error);
    });
  }

  async payWithRazorpay() {
    let options: any;
    let geten: any = this.regData.amount ? (this.regData.amount * 100) : null;
    if (this.regData.mobile.length < 10) {
      this.alert('Please Enter 10 Digit Mobile Number');
      return false;
    }
    else {
      options = {
        key: 'rzp_live_yQEAge1ipVDRUU',
        amount: geten,
        description: 'Credits to policecare',
        image: 'http://www.mypolicecare.com/wp-content/uploads/2022/01/policecare-logo.png',
        // order_id: 'order_Cp10EhSaf7wLbS',//Order ID generated in Step 1
        currency: 'INR',
        name: 'policecare',
        prefill: {
          contact: this.regData.mobile,
          name: this.regData.name,
          email: this.regData.email
        },
        theme: {
          color: '#3399cc'
        }
      };
      try {
        let data = (await Checkout.open(options));
        this.presentAlert(data.response);
      } catch (error: any) {
        const err = JSON.parse(error);
        this.alert(err.description);
      }
      return;
    }
  }

  async presentAlert(response: any) {
    const alert = await this.alertController.create({
      message: response['razorpay_payment_id'],
      backdropDismiss: true,
    });

    await alert.present();
  }

  async alert(message: string) {
    const alertVal = await this.alertController.create({
      message: message,
      buttons: ['OK']
    });
    await alertVal.present();
  }

  sendEmail() { }

}
