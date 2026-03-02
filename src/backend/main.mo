import Array "mo:core/Array";
import Time "mo:core/Time";
import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  type Role = { #admin; #student };

  type User = {
    id : Text;
    name : Text;
    email : Text;
    role : Role;
    subjectInterests : [Text];
    enrollmentDate : Time.Time;
  };

  module User {
    public func compare(user1 : User, user2 : User) : Order.Order {
      Text.compare(user1.id, user2.id);
    };
  };

  type Note = {
    id : Text;
    title : Text;
    subject : Text;
    description : Text;
    uploadDate : Time.Time;
    uploadedBy : Text;
  };

  module Note {
    public func compare(note1 : Note, note2 : Note) : Order.Order {
      Text.compare(note1.id, note2.id);
    };
  };

  type Announcement = {
    id : Text;
    title : Text;
    content : Text;
    postedDate : Time.Time;
    postedBy : Text;
    priority : Nat;
  };

  module Announcement {
    public func compare(announcement1 : Announcement, announcement2 : Announcement) : Order.Order {
      Text.compare(announcement1.id, announcement2.id);
    };
  };

  type TimetableEntry = {
    id : Text;
    subject : Text;
    teacher : Text;
    dayOfWeek : Text;
    startTime : Text;
    endTime : Text;
    room : Text;
  };

  module TimetableEntry {
    public func compare(entry1 : TimetableEntry, entry2 : TimetableEntry) : Order.Order {
      Text.compare(entry1.id, entry2.id);
    };
  };

  type LiveClass = {
    id : Text;
    title : Text;
    subject : Text;
    description : Text;
    meetingLink : Text;
    scheduledDate : Time.Time;
    durationMinutes : Nat;
    isLiveNow : Bool;
    createdBy : Text;
  };

  module LiveClass {
    public func compare(class1 : LiveClass, class2 : LiveClass) : Order.Order {
      Text.compare(class1.id, class2.id);
    };
  };

  type Question = {
    id : Text;
    text : Text;
    options : [Text];
    correctOptionIndex : Nat;
  };

  type Test = {
    id : Text;
    title : Text;
    subject : Text;
    description : Text;
    timeLimitMinutes : Nat;
    questions : [Question];
    status : Text;
    createdBy : Text;
    createdAt : Time.Time;
  };

  module Test {
    public func compare(test1 : Test, test2 : Test) : Order.Order {
      Text.compare(test1.id, test2.id);
    };
  };

  type TestAttempt = {
    id : Text;
    testId : Text;
    studentId : Text;
    answers : [Nat];
    score : Nat;
    totalQuestions : Nat;
    submittedAt : Time.Time;
  };

  module TestAttempt {
    public func compare(attempt1 : TestAttempt, attempt2 : TestAttempt) : Order.Order {
      Text.compare(attempt1.id, attempt2.id);
    };
  };

  let users = Map.empty<Text, User>();
  let notes = Map.empty<Text, Note>();
  let announcements = Map.empty<Text, Announcement>();
  let timetable = Map.empty<Text, TimetableEntry>();
  let userNotes = Map.empty<Text, List.List<Text>>();
  let liveClasses = Map.empty<Text, LiveClass>();
  let tests = Map.empty<Text, Test>();
  let testAttempts = Map.empty<Text, List.List<TestAttempt>>();

  // User Management
  public query ({ caller }) func getAllUsers() : async [User] {
    users.values().toArray().sort();
  };

  public query ({ caller }) func getUsersByRole(role : Role) : async [User] {
    users.values().filter(func(user) { user.role == role }).toArray().sort();
  };

  public shared ({ caller }) func addUser(user : User) : async () {
    if (users.containsKey(user.id)) {
      Runtime.trap("User with this ID already exists");
    };
    users.add(user.id, user);
  };

  public shared ({ caller }) func updateUser(user : User) : async () {
    switch (users.get(user.id)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?_) { users.add(user.id, user) };
    };
  };

  // Notes Management
  public query ({ caller }) func getAllNotes() : async [Note] {
    notes.values().toArray().sort();
  };

  public query ({ caller }) func getNotesBySubject(subject : Text) : async [Note] {
    notes.values().filter(func(note) { note.subject == subject }).toArray().sort();
  };

  public shared ({ caller }) func addNote(note : Note) : async () {
    if (notes.containsKey(note.id)) {
      Runtime.trap("Note with this ID already exists");
    };
    notes.add(note.id, note);
  };

  public shared ({ caller }) func updateNote(note : Note) : async () {
    switch (notes.get(note.id)) {
      case (null) { Runtime.trap("Note does not exist") };
      case (?_) { notes.add(note.id, note) };
    };
  };

  public shared ({ caller }) func deleteNote(noteId : Text) : async () {
    if (not notes.containsKey(noteId)) {
      Runtime.trap("Note does not exist");
    };
    notes.remove(noteId);
  };

  // Announcements
  public query ({ caller }) func getAllAnnouncements() : async [Announcement] {
    announcements.values().toArray().sort();
  };

  public shared ({ caller }) func addAnnouncement(announcement : Announcement) : async () {
    if (announcements.containsKey(announcement.id)) {
      Runtime.trap("Announcement with this ID already exists");
    };
    announcements.add(announcement.id, announcement);
  };

  public shared ({ caller }) func deleteAnnouncement(announcementId : Text) : async () {
    if (not announcements.containsKey(announcementId)) {
      Runtime.trap("Announcement does not exist");
    };
    announcements.remove(announcementId);
  };

  // Timetable
  public query ({ caller }) func getAllTimetableEntries() : async [TimetableEntry] {
    timetable.values().toArray().sort();
  };

  public shared ({ caller }) func addTimetableEntry(entry : TimetableEntry) : async () {
    if (timetable.containsKey(entry.id)) {
      Runtime.trap("Timetable entry with this ID already exists");
    };
    timetable.add(entry.id, entry);
  };

  public shared ({ caller }) func updateTimetableEntry(entry : TimetableEntry) : async () {
    switch (timetable.get(entry.id)) {
      case (null) { Runtime.trap("Timetable entry does not exist") };
      case (?_) { timetable.add(entry.id, entry) };
    };
  };

  public shared ({ caller }) func deleteTimetableEntry(entryId : Text) : async () {
    if (not timetable.containsKey(entryId)) {
      Runtime.trap("Timetable entry does not exist");
    };
    timetable.remove(entryId);
  };

  // Progress Tracking
  public shared ({ caller }) func markNoteAsRead(userId : Text, noteId : Text) : async () {
    switch (userNotes.get(userId)) {
      case (null) {
        if (not users.containsKey(userId)) {
          Runtime.trap("User does not exist");
        };
        let notesList = List.empty<Text>();
        notesList.add(noteId);
        userNotes.add(userId, notesList);
      };
      case (?notesList) {
        if (notesList.toArray().find(func(x) { x == noteId }) == null) {
          notesList.add(noteId);
        };
      };
    };
  };

  public query ({ caller }) func getReadNotes(userId : Text) : async [Text] {
    switch (userNotes.get(userId)) {
      case (null) { [] };
      case (?notesList) { notesList.toArray() };
    };
  };

  // Live Classes
  public shared ({ caller }) func addLiveClass(liveClass : LiveClass) : async () {
    if (liveClasses.containsKey(liveClass.id)) {
      Runtime.trap("Live class with this ID already exists");
    };
    liveClasses.add(liveClass.id, liveClass);
  };

  public shared ({ caller }) func updateLiveClass(liveClass : LiveClass) : async () {
    switch (liveClasses.get(liveClass.id)) {
      case (null) { Runtime.trap("Live class does not exist") };
      case (?_) { liveClasses.add(liveClass.id, liveClass) };
    };
  };

  public shared ({ caller }) func deleteLiveClass(liveClassId : Text) : async () {
    if (not liveClasses.containsKey(liveClassId)) {
      Runtime.trap("Live class does not exist");
    };
    liveClasses.remove(liveClassId);
  };

  public query ({ caller }) func getAllLiveClasses() : async [LiveClass] {
    liveClasses.values().toArray().sort();
  };

  // Online Tests
  public shared ({ caller }) func addTest(test : Test) : async () {
    if (tests.containsKey(test.id)) {
      Runtime.trap("Test with this ID already exists");
    };
    tests.add(test.id, test);
  };

  public shared ({ caller }) func updateTest(test : Test) : async () {
    switch (tests.get(test.id)) {
      case (null) { Runtime.trap("Test does not exist") };
      case (?_) { tests.add(test.id, test) };
    };
  };

  public shared ({ caller }) func deleteTest(testId : Text) : async () {
    if (not tests.containsKey(testId)) {
      Runtime.trap("Test does not exist");
    };
    tests.remove(testId);
  };

  public query ({ caller }) func getAllTests() : async [Test] {
    tests.values().toArray().sort();
  };

  public query ({ caller }) func getTestsBySubject(subject : Text) : async [Test] {
    tests.values().filter(func(test) { test.subject == subject }).toArray().sort();
  };

  public shared ({ caller }) func publishTest(testId : Text) : async () {
    switch (tests.get(testId)) {
      case (null) { Runtime.trap("Test does not exist") };
      case (?test) {
        let updatedTest = { test with status = "published" };
        tests.add(testId, updatedTest);
      };
    };
  };

  public shared ({ caller }) func closeTest(testId : Text) : async () {
    switch (tests.get(testId)) {
      case (null) { Runtime.trap("Test does not exist") };
      case (?test) {
        let updatedTest = { test with status = "closed" };
        tests.add(testId, updatedTest);
      };
    };
  };

  public query ({ caller }) func getTestAttempts(testId : Text) : async [TestAttempt] {
    let attemptsByTestId = List.empty<TestAttempt>();
    for ((studentId, attemptsList) in testAttempts.entries()) {
      attemptsByTestId.addAll(
        attemptsList.values().filter(
          func(attempt) { attempt.testId == testId },
        )
      );
    };
    attemptsByTestId.toArray().sort();
  };

  public shared ({ caller }) func submitTestAttempt(testId : Text, studentId : Text, answers : [Nat]) : async Nat {
    switch (tests.get(testId)) {
      case (null) { Runtime.trap("Test does not exist") };
      case (?test) {
        if (test.status != "published") {
          Runtime.trap("Test is not available for attempts");
        };

        if (answers.size() != test.questions.size()) {
          Runtime.trap("Answer count mismatch");
        };

        var score = 0;
        for (i in Nat.range(0, test.questions.size())) {
          if (answers[i] == test.questions[i].correctOptionIndex) {
            score += 1;
          };
        };

        let attempt : TestAttempt = {
          id = studentId # testId # Time.now().toText();
          testId;
          studentId;
          answers;
          score;
          totalQuestions = test.questions.size();
          submittedAt = Time.now();
        };

        switch (testAttempts.get(studentId)) {
          case (null) {
            let attemptsList = List.empty<TestAttempt>();
            attemptsList.add(attempt);
            testAttempts.add(studentId, attemptsList);
          };
          case (?attemptsList) {
            attemptsList.add(attempt);
          };
        };

        score;
      };
    };
  };

  public query ({ caller }) func getStudentAttempts(studentId : Text) : async [TestAttempt] {
    switch (testAttempts.get(studentId)) {
      case (null) { [] };
      case (?attemptsList) {
        attemptsList.toArray().sort();
      };
    };
  };
};
