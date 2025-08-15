import { DatePipe, HashLocationStrategy, LocationStrategy } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthGuardService } from './services/auth-guard.service';
import { AuthenticationService } from './services/authentication.service';
import { ControllersService } from './services/controllers.service';
import { LoadingService } from './services/loading.service';
import { ProviderService } from './services/provider.service';
import { SharedDataProvider } from './services/shared-data.service';
import { HttpClientModule } from '@angular/common/http';
// import { SwiperModule } from 'swiper/angular';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule,     IonicModule.forRoot({
    scrollAssist: true,
    scrollPadding: false
  }),
    HttpClientModule, AppRoutingModule
  ],
  providers: [
  //   AuthGuardService,
  //  // AuthenticationService,
  //   ProviderService,
  //   LoadingService,
  //   ControllersService,
  //   SharedDataProvider
    DatePipe,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy},
    {provide: LocationStrategy, useClass: HashLocationStrategy}],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {}
