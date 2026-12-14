export interface SingleQuestionResponse {
  status: boolean
  code: number
  payload: Payload
}

export interface Payload {
  question: QuestionDetails
}

export interface QuestionDetails {
  id: string
  text: string
  examId: string
  immutable: boolean
  createdAt: string
  updatedAt: string
  exam: Exam
  answers: Answer[]
}

export interface Exam {
  id: string
  title: string
}

export interface Answer {
  id: string
  text: string
}
