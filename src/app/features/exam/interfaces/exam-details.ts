export interface ExamDetailsResponse {
    status: boolean
    code: number
    payload: Payload
}

export interface Payload {
    exam: ExamDetails
}

export interface ExamDetails {
    id: string
    title: string
    description: string
    image: string
    duration: number
    diplomaId: string
    immutable: boolean
    createdAt: string
    updatedAt: string
    diploma: Diploma
    questionsCount: number
}

export interface Diploma {
    id: string
    title: string
    description: string
    image: string
}
