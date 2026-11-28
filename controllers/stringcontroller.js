exports.showmsg =(msg)=>
{
    console.log(msg)
}
exports.countVowel=(s)=>
{
    count=0
    
}
exports.countVowel=(s)=>
{
    let count=0
    for (let p of s){
        if(p=='A'||p=='a'||p=='E'||p=='e'||p=='I'||p=='i'||p=='O'||p=='o'||p=='U'||p=='u'){
            count++
        }
    }
    return count
}