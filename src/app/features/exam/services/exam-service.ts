import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { QuestionsResponse } from '../interfaces/questions-response';
import { environment } from '../../../../environments/environment';
import { ExamDetailsResponse } from '../interfaces/exam-details';

@Service()
export class ExamService {
    private _httpClient = inject(HttpClient)

    getAllQuestions(examId : string):Observable<QuestionsResponse>{
        return this._httpClient.get<QuestionsResponse>(`${environment.baseUrl}/questions/exam/${examId}`)
    }

    getExamDetails(examId : string):Observable<ExamDetailsResponse>{
        return this._httpClient.get<ExamDetailsResponse>(`${environment.baseUrl}/exams/${examId}`)
    }
}
