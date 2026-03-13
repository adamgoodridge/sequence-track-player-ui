import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { MainLayout } from '@components/templates'
import { PageContainer } from '@components/molecules'
import HomePage from '@pages/HomePage'
import FeedsPage from '@pages/AllFeedPage'
import FeedDetailPage from '@pages/FeedPage'
import MainSettingForm from '@pages/MainSettingForm'
import NotFound from '@pages/NotFound'
import FeedLoading from '@pages/FeedLoading'

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/feed/list/current" element={<FeedsPage />} />
          <Route path="/feed/:id" element={<FeedDetailPage />} />
          <Route path="/settings/main" element={<MainSettingForm />} />
          <Route path='/feed/get/random/*' element={<FeedLoading/>} />
          <Route path="/test" element={<PageContainer><h1>Test Page</h1><p>This is the test page!</p></PageContainer>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </Router>
  )
}
export default App;