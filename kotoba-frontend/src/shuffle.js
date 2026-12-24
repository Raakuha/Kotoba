export function shuffle(items){
    const result = [...items]
    
    for(let i = result.length - 1; i > 0 ; i-- ){
        const j = Math.floor(Math.random()*(i+ 1));
        [result[j], result[i]] = [result[i], result[j]];

    }

    return result

}