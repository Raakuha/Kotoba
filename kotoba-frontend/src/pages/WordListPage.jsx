import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getWords } from '../api.js';
import Furigana from '../components/Furigana.jsx'
function WordListPage({showFurigana}) {
  const [words, setWords] = useState([]);
  const [q, setQ] = useState('')
  const [level, setLevel] = useState('')


  useEffect(() => {
    getWords({q, level}).then((data) => setWords(data));
    
  }, [q, level]);

  return (
    <section>
      <h2>Daftar kata</h2>
      <div className='word-filter'>
        <input type="search" value={q} onChange={(event) => setQ(event.target.value)}  />

        <select name="filter-level" value={level} onChange={(event) => setLevel(event.target.value)}>
            <option value=""> Semua Level</option>    
            <option value="N5">N5</option>    
            <option value="N4">N4</option>    
            <option value="N3">N3</option>    
            <option value="N2">N2</option>    
            <option value="N1">N1</option>    
        </select>    
      </div>

      {words.length === 0 &&  <p> Nggak ada kata yang cocok nich typo kalee</p>}
      <ul className="word-list">
        {words.map((word) => (
          <li key={word.id}>
            <Link to={`/words/${word.id}`}>
              <Furigana word = {word.word} reading = {word.reading} show={showFurigana}></Furigana> — {word.meaning}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default WordListPage;