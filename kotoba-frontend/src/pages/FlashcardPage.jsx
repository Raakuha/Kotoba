import { useEffect, useState } from "react";
import { getWords } from "../api";
import { shuffle } from "../shuffle";
import Furigana from "../components/Furigana";

function FlashcardPage({show}) {
  const [level, setLevel] = useState('')
  const [cards, setCards] = useState([])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)



  useEffect(()=>{
    getWords({level}).then((data)=>{
      setCards(shuffle(data))
      setIndex(0)
      setFlipped(false)
    })
  }, [level]);
    function gotoIndex(newIndex){
      setIndex(newIndex)
      setFlipped(false)

    }
    const card = cards[index];


    return (
      <section>
        <h2>Flashcard</h2>
        <select name="level" value={level} onChange={(event) =>{setLevel(event.target.value)}}>
            <option value=""> Semua Level</option>    
            <option value="N5">N5</option>    
            <option value="N4">N4</option>    
            <option value="N3">N3</option>    
            <option value="N2">N2</option>    
            <option value="N1">N1</option>
        </select>
        
        {!card && <p>Belum ada kata di level ini</p>}
        {card  && <>
            <p className="counter">
                {index + 1} / {cards.length}
            </p>
            <button type="button" className="flashcard"  onClick={() => setFlipped(!flipped)}>
               {!flipped && <span className="flashcard-word">{card.word}</span>}
               {flipped && <>
                  <span className="flashcard-word"><Furigana word={card.word} reading={card.reading} show={show}></Furigana></span>
                  <span>{card.reading}</span>
                  <span>{card.meaning}</span>
                  {card.sentence && <span>{card.sentence}</span>}
                  {card.sentence_translation && <span>{card.sentence_translation}</span>}
               </>}
            </button>
              <div className="flashcard-nav">
                <button type="button" onClick={() => gotoIndex(index - 1)} disabled={index === 0}>Sebelumnya</button>
                <button type="button" onClick={() => gotoIndex(index + 1)} disabled={index === cards.length - 1}>Sesudahnya</button>
                {/* Berikutnya: bentuknya sama, tinggal ganti isi dua titik-titiknya */}
              </div>
        </>}
       
      </section>
    );
  }
  
  export default FlashcardPage;