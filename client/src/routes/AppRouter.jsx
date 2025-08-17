import { Routes, Route } from 'react-router-dom';
import AuthRoute from './authRoute';
import MainRoute from './MainRoute';



export default function AppRouter() {
  return (
    <Routes>
      {AuthRoute()}
      {MainRoute()}
      <Route path="*" element={<h1>Sorry!!</h1>} />
    </Routes>
  );
}
