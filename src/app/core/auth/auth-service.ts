import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginResponse } from './interfaces/login-response';
import { parseToken } from '../../shared/helper/localstorage.helper';

@Service()
export class AuthService {
    private _context = inject(HttpClient)


    getToken() : string | null{
        return localStorage.getItem("token");
    }

    isLoggedIn() : boolean{
        const token = this.getToken();
        const payload = token? parseToken(token) : null;
        if (!payload?.expiresAt) {
            return false;
        }

        return new Date(payload.expiresAt).getTime() > Date.now();
    }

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

    logOut():void{
        localStorage.clear();
    }
}
