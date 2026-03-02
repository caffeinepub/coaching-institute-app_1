# Coaching Institute App

## Current State
Full-stack coaching institute app with:
- Role-based login (Admin / Student)
- Notes management (upload, browse, mark as read)
- Announcements board
- Weekly timetable
- Student progress tracking
- Search and dark mode

Backend exposes: Users, Notes, Announcements, TimetableEntries, userNotes (read tracking).

## Requested Changes (Diff)

### Add
- **Live Classes** -- Admin can schedule live classes with a meeting link (URL), subject, date/time, duration, and description. Students see upcoming and past live classes. A "Join" button opens the meeting link in a new tab. Admin can also mark a class as "live now" to highlight it for students.
- **Online Tests** -- Admin can create tests with a title, subject, time limit (minutes), and a set of MCQ questions (each with 4 options and a correct answer index). Students can attempt a test once, submit answers, and see their score and correct answers. Admin can view test results (student-wise scores). Tests have a status: draft, published, closed.

### Modify
- Admin navigation: add "Live Classes" and "Tests" tabs/sections
- Student navigation: add "Live" and "Tests" tabs
- Backend: add LiveClass, Test (with questions), TestAttempt data types and CRUD

### Remove
- Nothing removed

## Implementation Plan
1. Add Motoko types: LiveClass, Question, Test, TestAttempt
2. Backend functions:
   - addLiveClass, updateLiveClass, deleteLiveClass, getAllLiveClasses
   - addTest, updateTest, deleteTest, getAllTests, getTestsBySubject, publishTest, closeTest
   - submitTestAttempt (studentId, testId, answers[]) -> returns score
   - getTestAttempts (testId) -> all attempts (admin)
   - getStudentAttempts (studentId) -> student's own attempts
3. Frontend -- Admin:
   - Live Classes tab: list + form to schedule/edit/delete live classes, toggle "live now"
   - Tests tab: list + create test form (add questions dynamically), publish/close actions, results table per test
4. Frontend -- Student:
   - Live tab: upcoming live classes with Join button, "LIVE NOW" badge for active ones
   - Tests tab: list of published tests, attempt interface (MCQ one at a time or all at once), result screen with score and answer review
5. Wire all backend calls; persist data on canister
