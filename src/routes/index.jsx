import { Navigate, Route, Routes } from "react-router-dom";
import AppLayOut from "../layout";
import AdminDashboard from "../pages/AdminDashboard";
import CreateUser from "../pages/Students/createUser";
import StudentList from "../pages/Students/studentlist";
import AssignTask from "../pages/Task/assigntask";
import LogInPage from "../pages/login";
import UserProfile from "../pages/profile";
import { useSelector } from "react-redux";
import ProtectedRoute from "./protectedRoute";
import { getUserId, getUserRole } from "../Redux/Users/userSlice";
import VerifyEmail from "../component/common/VerificationPage";
import Teachers from "../pages/teachers";
import EachClassStudentPage from "../component/tables/studentsByClasses/eachClassStudent"
import MyTask from "../pages/Task/mytTask";
import AssignedTask  from "../pages/Task/assignedtask"

function AllRoutes() {
  const userRole = useSelector(getUserRole);
  const userId = useSelector(getUserId);

  // admin routes
  const adminRoute = [
    {
      path: "/dashboard",
      element: <AdminDashboard />,
    },
    {
      path: "/createsstudent",
      element: <CreateUser />,
    },
    {
      path: "/studentlist",
      element: <StudentList />,
    },

    {
      path: "/assigntask",
      element: <AssignTask />,
    },
    {
      path:"/students/:className" ,
      element:<EachClassStudentPage />,
    },

    {
      path: "/mytask",
      element: <MyTask />,
    },
    {
      path: "/assignedtask",
      element: <AssignedTask />,
    },
    {
      path: "/teachers",
      element: <Teachers />,
    },
    {
      path: "/profile",
      element: <UserProfile />,
    },
  ];

  // teachers routes
  const staffRoute = [
    {
      path: "/dashboard",
      element: <AdminDashboard />,
    },

    {
      path: "/studentlist",
      element: <StudentList />,
    },
    {
      path: "/assigntask",
      element: <AssignTask />,
    },

    {
      path: "/mytask",
      element: <MyTask />,
    },
    {
      path: "/teachers",
      element: <Teachers />,
    },
    {
      path: "/assignedtask",
      element: <AssignedTask />,
    },
    {
      path: "/profile",
      element: <UserProfile />,
    },
  ];

  // students routes
  const studentRoute = [
    {
      path: "/dashboard",
      element: <AdminDashboard />,
    },
    {
      path: "/teachers",
      element: <Teachers />,
    },
    {
      path: "/studentlist",
      element: <StudentList />,
    },
    {
      path: "/mytask",
      element: <MyTask />,
    },
    {
      path: "/profile",
      element: <UserProfile />,
    },
  ];

  return (
    <Routes>
      <Route element={<AppLayOut />}>
        {userRole === "admin" &&
          adminRoute.map((item) => {
            return (
              <Route
                key={item.path}
                path={item.path}
                element={
                  <ProtectedRoute
                    children={item.element}
                    requiredRole="admin"
                  />
                }
              />
            );
          })}
        {userRole === "staff" &&
          staffRoute.map((item) => {
            return (
              <Route
                key={item.path}
                path={item.path}
                element={
                  <ProtectedRoute
                    children={item.element}
                    requiredRole="staff"
                  />
                }
              />
            );
          })}
        {userRole === "student" &&
          studentRoute.map((item) => {
            return (
              <Route
                key={item.path}
                path={item.path}
                element={
                  <ProtectedRoute
                    children={item.element}
                    requiredRole="student"
                  />
                }
              />
            );
          })}
      </Route>
      
      <Route path="/verifiction/:email" element={<VerifyEmail />} />
      <Route
        path="/"
        element={userId ? <Navigate to="/dashboard" /> : <LogInPage />}
      />
    </Routes>
  );
}
export default AllRoutes;
