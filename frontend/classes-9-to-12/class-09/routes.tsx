import { config } from "./class.config";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Curriculum from "./pages/Curriculum";
import Lesson from "./pages/Lesson";
import AITutor from "./pages/AITutor";
import VoiceLearning from "./pages/VoiceLearning";
import IllustratedLesson from "./pages/IllustratedLesson";
import Lab from "./pages/Lab";
import Videos from "./pages/Videos";
import Practice from "./pages/Practice";
import Results from "./pages/Results";
import DailyGoals from "./pages/DailyGoals";
import Achievements from "./pages/Achievements";
import Analytics from "./pages/Analytics";
import ExamCentre from "./pages/ExamCentre";
import MockExam from "./pages/MockExam";
import Notes from "./pages/Notes";
import Planner from "./pages/Planner";
import QuestionBank from "./pages/QuestionBank";
import Revision from "./pages/Revision";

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
    lab: Lab,
    videos: Videos,
    practice: Practice,
    results: Results,
    missions: DailyGoals,
    achievements: Achievements,
    analytics: Analytics,
    exams: ExamCentre,
    exam: MockExam,
    notes: Notes,
    planner: Planner,
    questions: QuestionBank,
    revision: Revision,
  },
};
