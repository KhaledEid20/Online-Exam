import { Component, inject } from '@angular/core';
import { SubmissionResultResponse } from '../../interfaces/submitission-result';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [BaseChartDirective],
  selector: 'app-exam-result',
  styleUrl: './exam-result.css',
  templateUrl: './exam-result.html',
})
export class ExamResult {
  readonly submission: SubmissionResultResponse | undefined = history.state?.submission

  private readonly _route = inject(ActivatedRoute);
  private readonly _router = inject(Router);

  totalQuestion = this.submission?.payload.submission.totalQuestions ?? 0;
  correct = this.submission?.payload.submission.correctAnswers ?? 0;
  incorrect = this.submission?.payload.submission.wrongAnswers ?? 0;

  chartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Correct', 'Incorrect'],
    datasets: [{
      data: [this.correct, this.incorrect],
      backgroundColor: ['#00bc7d', '#ef4444'],
      borderWidth: 0,
    }],
  };

  chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    cutout: '50%',
    plugins: { legend: { position: 'bottom' } },
  };
  restart(){
    const examId = this.submission?.payload.submission.examId
      ?? this._route.parent?.snapshot.paramMap.get('id');

    if (examId) {
      this._router.navigate(['/main', 'exam', examId]);
    }
  }
  explore(){
    this._router.navigate(['/main' , 'diplomas'])
  }
}
