import React from "react";
import ReactDOM from "react-dom/client";
import { TestDashboard } from "./components/TestDashboard";

pendo.initialize({
  visitor: {
    id: "ANONYMOUS_VISITOR_ID",
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TestDashboard />
  </React.StrictMode>
);
