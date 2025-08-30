import { Outlet } from "react-router";

export const AdminLayout = () => {
  return (
    <div className="bg-gray-600">
      <Outlet></Outlet>
    </div>
  );
};
