export type UserRole = 'user' | 'admin';

export type TestStatus = 'available' | 'retry' | 'completed';

export type TestItem = {
    id: number;
    title: string;
    description: string;
    organization: string;
    direction: string;
    course: number;
    tags: string[];
    deadline: string;
    duration: number;
    score?: number;
    maxScore?: number;
    status: TestStatus;
};

export type TypeQuetion = 'text' | 'single' | 'multiple'

export type Option = {
    id: string;
    text: string;
};

export type Question = {
    id: string;
    type: TypeQuetion;
    points: number;
    correctAnswers: string[];
    title: string;
    description?: string;
    options?: Option[];
}