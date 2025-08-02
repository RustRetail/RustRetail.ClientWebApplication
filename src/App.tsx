import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/auth/Login";
import Home from "./pages/Home";
import Register from "./pages/auth/Register";
import NavBar from "./components/navbar/NavBar";
import NotFound from "./pages/NotFound";
import Profile from "./pages/users/Profile";
import Footer from "./components/Footer";
import ProductDetail from "./pages/products/ProductDetail";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <BrowserRouter>
        <NavBar />
        <main className="flex flex-grow flex-col my-10 px-15">
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/" element={<Home />} />
            <Route path="/auth">
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
            </Route>
            <Route path="/not-found" element={<NotFound />} />
            <Route path="/users">
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="/products">
              <Route path="detail" element={<ProductDetail />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
