import { createRoot } from "react-dom/client";
import App from "./unit-converter";

const rootElement = document.getElementById("unitconverter-root");
if (rootElement) {
  createRoot(rootElement).render(<App />);
} else {
  console.warn("Root element 'unitconverter-root' not found");
}

export { App };
export default App;