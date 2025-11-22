import { createRoot } from "react-dom/client";
import App from "./timer";

const rootElement = document.getElementById("timer-root");
if (rootElement) {
  createRoot(rootElement).render(<App />);
} else {
  console.warn("Root element 'timer-root' not found");
}

export { App };
export default App;