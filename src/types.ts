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
    status: TestStatus;
};