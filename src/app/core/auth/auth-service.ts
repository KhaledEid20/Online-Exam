import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../Environments/environment';
import { authError, LoginResponse } from './interfaces/login-response';

@Service()
export class AuthService {
    private _context = inject(HttpClient)

    Login(data : any): Observable<LoginResponse> {
        return this._context.post<LoginResponse>(`${environment.baseUrl}/auth/login`, data);
    }

    EmailVerification(data : {email : string | null}):Observable<{message: string ; code:string}>{
        return this._context.post<{message: string ; code:string}>
        (`${environment.baseUrl}/auth/send-email-verification` , data);
    }

    validateCode(data : {email:string ; code:string}):Observable<{message : string}>{
        return this._context.post<{message: string ; code:string}>
        (`${environment.baseUrl}/auth/confirm-email-verification` , data);
    }

    CreateAccount(data :any): Observable<LoginResponse>{
        return this._context.post<LoginResponse>(`${environment.baseUrl}/auth/register`, data);
    }

    resetPassword(data :any): Observable<any>{
        return this._context.post<any>(`${environment.baseUrl}/auth/resetPassword`, data);
    }
}
