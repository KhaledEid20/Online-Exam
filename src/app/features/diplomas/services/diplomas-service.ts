import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { DiplomasDataResponse } from '../interfaces/diplomas-data';
import { diplomaDetailsResponse } from '../interfaces/diploma-details';

@Service()
export class DiplomasService {
    private _httpClient = inject(HttpClient);

    getAllDiplomas(pageNumber : number , pageSize: number , sortby? : "title"|"createdAt" , orderBy? : "asc"|"desc" , immutable?:true|false , search? : string) : Observable<DiplomasDataResponse>{
        let params = new HttpParams()
            .set('page', pageNumber)
            .set('limit', pageSize);

        if (sortby) {
            params = params.set('sortby', sortby);
        }
        if (orderBy) {
            params = params.set('orderBy', orderBy);
        }
        if (immutable !== undefined) {
            params = params.set('immutable', immutable);
        }
        if (search) {
            params = params.set('search', search);
        }

        return this._httpClient.get<any>(`${environment.baseUrl}/diplomas`, { params });
    }

    getDiplomaByID(id:string):Observable<diplomaDetailsResponse>{
        return this._httpClient.get<diplomaDetailsResponse>(`${environment.baseUrl}/diplomas/${id}`)
    }
}
