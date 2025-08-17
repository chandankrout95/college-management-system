import { Route } from 'react-router-dom';
import LoginPage from '../features/auth/pages/LogInPage';

const AuthRoute = () => ([
    <Route key="auth">
      <Route path="/auth-login" element={<LoginPage />} />
    </Route>
]);

export default AuthRoute;
