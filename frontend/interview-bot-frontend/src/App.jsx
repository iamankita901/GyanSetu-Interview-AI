import InterviewPage from "./pages/InterviewPage";
import { UserProvider } from "./context/UserContext";
import "./styles/theme.css";

export default function App() {
  return (
    <UserProvider>
      <InterviewPage />
    </UserProvider>
  );
}


