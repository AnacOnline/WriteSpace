import { Routes, Route } from 'react-router-dom';
// import Layout from './main/Layout';
import Landing_Page from './components/Landing_page';
// import Login from './components/pages/Login';
// import Write from './components/pages/Write';
// import Display from './components/pages/Display';

export default function App() {
  return (
    <Routes>
      
        <Route index element={<Landing_Page />} />
        {/* <Route path="login" element={<Login />} />
        <Route path="write" element={<Write />} />
        <Route path="posts" element={<Display />} />
      */}
    </Routes>
  );
}