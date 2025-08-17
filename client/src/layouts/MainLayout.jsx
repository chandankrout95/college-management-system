import { Outlet } from 'react-router-dom';
import SideBar from '../components/mainLayout/SideBar';

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-white-50 overflow-hidden">
      <div className="flex-shrink-0 w-64 h-full border-r bg-white">
        <SideBar />
      </div>

      <div className=" flex-1  overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}
