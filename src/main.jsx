import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import "./main.css";
import "tailwindcss";

ReactDOM.createRoot(document.getElementById("root")).render(
  // <React.StrictMode>
  <HeroUIProvider>
    <ToastProvider />
    <App />
  </HeroUIProvider>
  // </React.StrictMode>,
);
