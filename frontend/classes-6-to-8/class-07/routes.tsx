import { config } from "./class.config";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Syllabus from "./pages/Syllabus";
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
import Progress from "./pages/Progress";

export const routes = {
  config,
  pages: {
    home: Dashboard,
    subjects: Subjects,
    syllabus: Syllabus,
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
    progress: Progress,
  },
};
