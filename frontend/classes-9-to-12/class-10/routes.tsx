import { config } from "./class.config";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Curriculum from "./pages/Curriculum";
import Lesson from "./pages/Lesson";
import AITutor from "./pages/AITutor";
import VoiceLearning from "./pages/VoiceLearning";
import IllustratedLesson from "./pages/IllustratedLesson";
import Videos from "./pages/Videos";
import QuestionBank from "./pages/QuestionBank";
import Practice from "./pages/Practice";
import ExamCentre from "./pages/ExamCentre";
import MockExam from "./pages/MockExam";
import Results from "./pages/Results";
import Analytics from "./pages/Analytics";
import Revision from "./pages/Revision";
import Planner from "./pages/Planner";
import Notes from "./pages/Notes";
import Achievements from "./pages/Achievements";
import NeetPreparation from "./pages/NeetPreparation";

export const routes = {
  config,
  pages: {
    home: Dashboard,
    subjects: Subjects,
    curriculum: Curriculum,
    lesson: Lesson,
    tutor: AITutor,
    voice: VoiceLearning,
    comic: IllustratedLesson,
    videos: Videos,
    questions: QuestionBank,
    practice: Practice,
    exams: ExamCentre,
    exam: MockExam,
    results: Results,
    analytics: Analytics,
    revision: Revision,
    planner: Planner,
    notes: Notes,
    achievements: Achievements,
    neet: NeetPreparation,
  },
};
