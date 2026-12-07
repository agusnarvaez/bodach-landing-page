import { Injectable, inject } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { environment } from '../../../environments/environment'

// Sólo datos: remitente, destinatario y armado del mail los decide mailing-api (sitio `bodach` en /mail/form).
export interface ContactForm {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  private http = inject(HttpClient)

  sendEmail(form: ContactForm): Observable<unknown> {
    return this.http.post(`${environment.MAIL_API}/mail/form`, { site: 'bodach', ...form })
  }
}
