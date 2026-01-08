// App.jsx

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import ProfilePage from "./Component/ProfilePage/ProfilePage";
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";
import TermsAndConditions from "./Policies/TermsAndConditions"
import StudentInfo from "./Component/StudentInfo/StudentInfo";
import SubjectSelector from "./Component/SchoolSubjectSelector/SchoolSubjectSelector";
import GroupSubjectSelector from "./Component/GroupSubjectSelector/GroupSubjectSelector";
import ExamSwitcher from "./Component/ExamSwitcher/ExamSwitcher";
import IntroAudioPage from "./Component/IntroAudioPage/IntroAudioPage";
import ResultPage from "./Component/ResultPage/ResultPage";
import HistoryQuestionPage from "./Component/MainQuestionPage/HistoryQuestionPage"; // ✅ new import
import EnglishQuestionPage from "./Component/MainQuestionPage/EnglishQuestionPage"; // ✅ new import
import "./App.css";
import PrivacyPolicy from "./Policies/PrivacyPolicy";

const HomePage = () => (
  <>
    <StudentInfo />
    <SubjectSelector />
    <GroupSubjectSelector />
    <ExamSwitcher />
  </>
);

// 👇 Wrapper to access location and hide ONLY footer
const AppLayout = () => {
  const location = useLocation();
  const isQuestionOrResultPage =
    location.pathname === "/questions" ||
    location.pathname === "/result" ||
    location.pathname === "/history"; // ✅ extended for history

  return (
    <>
      {/* Header always visible */}
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/english-questions" element={<EnglishQuestionPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/history-questions" element={<HistoryQuestionPage />} />
        <Route path="/intro" element={<IntroAudioPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />{" "}
        {/* ✅ ƏLAVƏ OLUNDU */}
      </Routes>

      {/* Footer only on non-question + non-result + non-history pages */}
      {!isQuestionOrResultPage && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
