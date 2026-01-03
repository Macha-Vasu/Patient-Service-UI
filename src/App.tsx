import { Component, ErrorInfo, ReactNode } from "react";
import PatientPage from "./components/PatientPage";
import { useAuth } from "./auth/AuthContext";
import LoginPage from "./components/LoginPage";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return <div>no data</div>;
    }

    return this.props.children;
  }
}

function App() {
  const { token } = useAuth();
  return (
    <div>
      <header>
        <h1>Patient Service</h1>
      </header>
      <ErrorBoundary>
        {token ? <PatientPage /> : <LoginPage />}
      </ErrorBoundary>
    </div>
  );
}

export default App;
