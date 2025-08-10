import {BrowserRouter, Route, Routes} from "react-router-dom";
import "./App.css";
import {RegisterPage} from "./auth/register/RegisterPage";
import {LoginPage} from "./auth/login/LoginPage";
import {Dashboard} from "./dashboard/Dashboard.tsx";

function App() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" Component={LoginPage}/>
                    <Route path="/register" Component={RegisterPage}/>
                    <Route path="/" Component={Dashboard}/>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
