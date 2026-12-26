import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class ProfileService {

readonly _context = inject(HttpClient)



    updateProfile(data : any):Observable<any>{
        return this._context.patch(`${environment.baseUrl}/users/profile` , data)
    }
    emailUpdate(data : any):Observable<any>{
        return this._context.post(`${environment.baseUrl}/users/email/request` , data)
    }
    confirmCode(data : any):Observable<any>{
        return this._context.post(`${environment.baseUrl}/users/email/confirm` , data)
    }
    deleteAccount():Observable<any>{
        return this._context.delete(`${environment.baseUrl}/users/account`)
    }
}
