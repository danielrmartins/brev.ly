import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/home";
import { Redirect } from "./pages/redirect";
import { UrlNotFound } from "./pages/url-not-found";

export function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/url/not-found" element={<UrlNotFound />} />
          <Route path="/:slug" element={<Redirect />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="bottom-right" reverseOrder={false} toastOptions={{
          duration: 3000,
          className: "",
          style: { background: "transparent", padding: 0, boxShadow: "none" }
        }}/>
    </>
  )
}
