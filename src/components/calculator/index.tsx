import { createRoot } from "react-dom/client";
import App from "./calculator";

const rootElement = document.getElementById("calculator-root");
if (rootElement) {
  createRoot(rootElement).render(<App />);
} else {
  console.warn("Root element 'calculator-root' not found");
}

export { App };
export default App;