import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TestAttempt {
    id: string;
    studentId: string;
    answers: Array<bigint>;
    submittedAt: Time;
    score: bigint;
    totalQuestions: bigint;
    testId: string;
}
export interface Note {
    id: string;
    title: string;
    subject: string;
    description: string;
    uploadDate: Time;
    uploadedBy: string;
}
export interface LiveClass {
    id: string;
    title: string;
    subject: string;
    scheduledDate: Time;
    createdBy: string;
    description: string;
    meetingLink: string;
    durationMinutes: bigint;
    isLiveNow: boolean;
}
export type Time = bigint;
export interface User {
    id: string;
    name: string;
    role: Role;
    email: string;
    subjectInterests: Array<string>;
    enrollmentDate: Time;
}
export interface Announcement {
    id: string;
    title: string;
    postedBy: string;
    content: string;
    postedDate: Time;
    priority: bigint;
}
export interface Test {
    id: string;
    status: string;
    title: string;
    subject: string;
    createdAt: Time;
    createdBy: string;
    description: string;
    timeLimitMinutes: bigint;
    questions: Array<Question>;
}
export interface TimetableEntry {
    id: string;
    startTime: string;
    subject: string;
    endTime: string;
    dayOfWeek: string;
    room: string;
    teacher: string;
}
export interface Question {
    id: string;
    text: string;
    correctOptionIndex: bigint;
    options: Array<string>;
}
export enum Role {
    admin = "admin",
    student = "student"
}
export interface backendInterface {
    addAnnouncement(announcement: Announcement): Promise<void>;
    addLiveClass(liveClass: LiveClass): Promise<void>;
    addNote(note: Note): Promise<void>;
    addTest(test: Test): Promise<void>;
    addTimetableEntry(entry: TimetableEntry): Promise<void>;
    addUser(user: User): Promise<void>;
    closeTest(testId: string): Promise<void>;
    deleteAnnouncement(announcementId: string): Promise<void>;
    deleteLiveClass(liveClassId: string): Promise<void>;
    deleteNote(noteId: string): Promise<void>;
    deleteTest(testId: string): Promise<void>;
    deleteTimetableEntry(entryId: string): Promise<void>;
    getAllAnnouncements(): Promise<Array<Announcement>>;
    getAllLiveClasses(): Promise<Array<LiveClass>>;
    getAllNotes(): Promise<Array<Note>>;
    getAllTests(): Promise<Array<Test>>;
    getAllTimetableEntries(): Promise<Array<TimetableEntry>>;
    getAllUsers(): Promise<Array<User>>;
    getNotesBySubject(subject: string): Promise<Array<Note>>;
    getReadNotes(userId: string): Promise<Array<string>>;
    getStudentAttempts(studentId: string): Promise<Array<TestAttempt>>;
    getTestAttempts(testId: string): Promise<Array<TestAttempt>>;
    getTestsBySubject(subject: string): Promise<Array<Test>>;
    getUsersByRole(role: Role): Promise<Array<User>>;
    markNoteAsRead(userId: string, noteId: string): Promise<void>;
    publishTest(testId: string): Promise<void>;
    submitTestAttempt(testId: string, studentId: string, answers: Array<bigint>): Promise<bigint>;
    updateLiveClass(liveClass: LiveClass): Promise<void>;
    updateNote(note: Note): Promise<void>;
    updateTest(test: Test): Promise<void>;
    updateTimetableEntry(entry: TimetableEntry): Promise<void>;
    updateUser(user: User): Promise<void>;
}
