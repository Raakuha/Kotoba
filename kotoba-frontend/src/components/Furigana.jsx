import { hasKanji, splitFurigana } from "../furigana";



function Furigana({word, reading, show}){
    if(!hasKanji(word) || show == false){
        return word
    }
    const { before, base, rt, after} = splitFurigana(word, reading)
    return(
        <>
        {before}
        <ruby>
            {base}
            <rt>{rt}</rt>
        </ruby>
        {after}
        </>
    )


}


export default Furigana