import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

// The site is a single page; legacy routes map to their section so existing links keep working.
const LEGACY_ROUTES = {
  '/about': 'about',
  '/skills': 'skills',
  '/experience': 'experience',
  '/projects': 'projects',
  '/process': 'projects',
  '/contact': 'contact',
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        {Object.entries(LEGACY_ROUTES).map(([path, section]) => (
          <Route key={path} path={path} element={<HomePage section={section} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
