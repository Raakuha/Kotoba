const KANJI = /[\u3400-\u9fff々]/;

export function hasKanji(text){
    return KANJI.test(text)
}


export function splitFurigana(word, reading){
    let start = 0;

    while(start < word.length && word[start] === reading[start]){
        start++
    }

    let end = 0
    while(end < word.length - start && word.at(-1 - end) === reading.at(-1 - end) ){
        end++
    }

    return{
        before: word.slice(0, start),
        base: word.slice(start, word.length - end),
        rt: reading.slice(start, reading.length - end),
        after: word.slice(word.length - end)
    }

}