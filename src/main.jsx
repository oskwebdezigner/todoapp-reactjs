import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from './App'

const mainElement = document.getElementById('root');

createRoot(mainElement).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)