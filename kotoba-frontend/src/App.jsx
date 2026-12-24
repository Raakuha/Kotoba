import { NavLink, Route, Routes } from 'react-router';
import WordListPage from './pages/WordListPage.jsx';
import WordDetailPage from './pages/WordDetailPage.jsx';
import WordFormPage from './pages/WordFormPage.jsx';
import FlashcardPage from './pages/FlashcardPage.jsx';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Kotoba</h1>
        <nav className="menu">
          <NavLink to="/">Daftar kata</NavLink>
          <NavLink to="/words/new">Tambah kata</NavLink>
          <NavLink to="/flashcard">Flashcard</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<WordListPage />} />
          <Route path="/words/new" element={<WordFormPage key="new" />} />
          <Route path="/words/:id" element={<WordDetailPage />} />
          <Route path="/words/:id/edit" element={<WordFormPage key="edit" />} />
          <Route path="/flashcard" element={<FlashcardPage />} />
          <Route path="*" element={<p>Halaman nggak ditemukan.</p>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;