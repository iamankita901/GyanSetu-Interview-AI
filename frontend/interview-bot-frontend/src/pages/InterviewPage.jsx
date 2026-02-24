import { useState, useContext } from "react";
import MainLayout from "../components/layout/MainLayout";
import StartPanel from "../components/interview/StartPanel";
import ChatPanel from "../components/interview/ChatPanel";
import CoursesPanel from "../components/courses/CoursesPanel";
import FirstTimeModal from "../components/onboarding/FirstTimeModal";
import { UserContext } from "../context/user-context";

export default function InterviewPage() {

  const { user } = useContext(UserContext);
  const [started, setStarted] = useState(false);
  const [activeSection, setActiveSection] = useState("interview");

  return (
    <>
      {!user && <FirstTimeModal />}

      <MainLayout
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      >
        {activeSection === "courses" && <CoursesPanel />}

        {activeSection === "interview" && !started && (
          <StartPanel onStart={() => setStarted(true)} />
        )}

        {activeSection === "interview" && started && <ChatPanel />}
      </MainLayout>
    </>
  );
}
