
import { Question } from './interfaces/questions-response';

export function mapQuestionsToId(res: Question[]) {
    return res.map(q => q.id);
}