import { Link, useParams, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { getWord, deleteWord } from '../api';
import Furigana from '../components/Furigana';

function WordDetailPage({showFurigana}) {
  const { id } = useParams();
  const[word, setWord] = useState(null);
  const[loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getWord(id).then((data) => {
      setWord(data);
      setLoading(false);
    })
  }, [id]);
  function handleDelete() {
    if (!window.confirm(`Hapus kata ${word.word}?`)) {
      return;
    }

    deleteWord(word.id).then((response) => {
      if (response.status === 204) {
        navigate('/');
      }
    });
  }
  if (loading) {
    return <p>Memuat...</p>;
  }

  if (!word) {
    return (
      <section>
        <p>Kata nggak ketemu.</p>
        <Link to="/">Kembali ke daftar</Link>
      </section>
    );
  }

  return (
    <section className="word-detail">
      <h2><Furigana word={word.word} reading={word.reading} show={showFurigana}></Furigana></h2> 
      <p className="reading">{word.reading}</p>

      <dl>
        <dt>Arti</dt>
        <dd>{word.meaning}</dd>
        <dt>Level JLPT</dt>
        <dd>{word.jlpt_level}</dd>
        <dt>Jenis kata</dt>
        <dd>{word.word_type}</dd>
      </dl>

      {word.sentence && (
        <div className="example">
          <p>{word.sentence}</p>
          <p>{word.sentence_translation}</p>
        </div>
      )}

      {word.notes && <p className="notes">Catatan: {word.notes}</p>}

      <div className="actions">
        <Link to={`/words/${word.id}/edit`}>Edit</Link>
        <button type="button" onClick={handleDelete}>Hapus</button>
        <Link to="/">Kembali ke daftar</Link>
      </div>
    </section>
  );

}

export default WordDetailPage;