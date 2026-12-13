export interface QuestionsResponse {
    status: boolean
    code: number
    payload: Payload
}

export interface Payload {
    questions: Question[]
}

export interface Question {
    id: string
}