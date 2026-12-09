import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./Layout";
import HomePage from "./Homepage";
import About from "./About";
import Contact from "./Contact";
import { Register } from "./Register";
import { Login } from "./login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;