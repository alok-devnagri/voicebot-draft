import { type JSX } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/home/index";
import NewAgent from "../pages/agent/new-agent";
import FinanceDashboard from "../pages/test/page";

const isAuthenticated = true;
const userRole = "admin";

const AuthGuard = ({ children }: { children: JSX.Element }) => {
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return children;
};

const RoleGuard = ({ children, allowed }: { children: JSX.Element; allowed: string[] }) => {
    if (!allowed.includes(userRole)) return <Navigate to="/unauthorized" replace />;
    return children;
};

const Agents = () => <div>Agents List</div>;
const AgentDetails = () => <div>Agent Details</div>;
const AdminPanel = () => <div>Admin Panel</div>;
const Login = () => <div>Login</div>;
const Unauthorized = () => <div>Unauthorized</div>;

const MainRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route
                path="/"
                element={
                    <AuthGuard>
                        <HomePage />
                    </AuthGuard>
                }
            />
            <Route
                path="/new-agent"
                element={
                    <AuthGuard>
                        <NewAgent />
                    </AuthGuard>
                }
            />
            <Route
                path="/test"
                element={
                    <AuthGuard>
                        <FinanceDashboard />
                    </AuthGuard>
                }
            />

            <Route
                path="/agents"
                element={
                    <AuthGuard>
                        <Agents />
                    </AuthGuard>
                }
            />

            <Route
                path="/agents/:id"
                element={
                    <AuthGuard>
                        <AgentDetails />
                    </AuthGuard>
                }
            />

            <Route
                path="/admin"
                element={
                    <AuthGuard>
                        <RoleGuard allowed={["admin"]}>
                            <AdminPanel />
                        </RoleGuard>
                    </AuthGuard>
                }
            />

            <Route path="/unauthorized" element={<Unauthorized />} />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default MainRoutes;
