import { Routes as RouterRoutes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BlogDetail from './pages/BlogDetail';
import CreateBlog from './pages/CreateBlog';
import EditBlog from './pages/EditBlog';
import UserProfile from './pages/UserProfile';

const Routes = () => {
  return (
    <RouterRoutes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/blogs/:slug" element={<BlogDetail />} />
      <Route path="/create" element={
        <PrivateRoute>
          <CreateBlog />
        </PrivateRoute>
      } />
      <Route path="/edit/:id" element={
        <PrivateRoute>
          <EditBlog />
        </PrivateRoute>
      } />
      <Route path="/profile/:username" element={<UserProfile />} />
    </RouterRoutes>
  );
};

export default Routes;
