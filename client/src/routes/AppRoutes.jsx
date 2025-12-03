import { Routes, Route } from "react-router-dom"

import Register from "../Pages/Register"
import Login from "../Pages/Login"
import JobListing from "../Pages/JobListing"
import HRDashboard from "../Pages/HRDashboard"

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs-posting" element={<JobListing />} />
            <Route path="/add-job-posting" element={<HRDashboard />} />
        </Routes>
    )
}

export default AppRoutes