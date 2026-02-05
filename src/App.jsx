import { Routes , Route } from "react-router-dom";
import Home from "./Pages/Home"
import Jobs from "./Pages/Jobs"
import Apply from "./Pages/Apply"
import Login from "./Pages/Login"
import Admin from "./Pages/Admin"
import Navbar from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";

function App(){
    return(
        <>
        <Navbar/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/jobs" element={<Jobs/>}/>
            <Route path="/apply/:id" element={<Apply/>}/>
            <Route path="/login" element = {<Login/>}/>
            <Route path="/admin" element = {<ProtectedRoute><Admin/></ProtectedRoute>}/>
        </Routes>
        </>
    );
}

export default App;