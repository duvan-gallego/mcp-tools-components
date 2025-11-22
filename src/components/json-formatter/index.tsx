import { createRoot } from "react-dom/client";
import App from "./json-formatter";

const rootElement = document.getElementById("jsonformatter-root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
} else {
  console.warn("Root element 'jsonformatter-root' not found");
}

export { App };
export default App;