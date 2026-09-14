import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Layout from "./layout/Layout";
import Signup from "./Pages/Signup";
import Todo from "./Pages/Todo";
import ProtectedRoute from "./ProtectedRoute";
import Compounent1 from "./Component1";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/" element={<Layout />}>
        <Route element={<ProtectedRoute />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="todo" element={<Todo />} />
          <Route path="context" element={<Compounent1/>}/>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
