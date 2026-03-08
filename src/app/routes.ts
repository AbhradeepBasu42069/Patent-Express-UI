import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./pages/LandingPage";
import { LeadGenFlow } from "./pages/LeadGenFlow";
import { CheckoutPage } from "./pages/CheckoutPage";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "start", Component: LeadGenFlow },
      { path: "checkout", Component: CheckoutPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
