import { AppProviders } from "./app/providers";
import { AppRoutes } from "./app/routes";
import { useAppBootstrap } from "./app/use-app-bootstrap";
import { CzSkin } from "./components/cz-skin";

function App() {
  const { config, profile } = useAppBootstrap();

  return (
    <AppProviders config={config} profile={profile}>
      <CzSkin />
      <AppRoutes />
    </AppProviders>
  )
}

export default App
