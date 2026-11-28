const number = require("./controllers/numbercontroller");
const string = require("./controllers/stringcontroller");
const fetch = require("./controllers/fatchcontrolles")
const prompt = require("prompt-sync")();

function main() {

    let a = 10;
    let b = 20;

    let c = number.add(a, b);

    string.showmsg("Sum is " + c);

    string.showmsg("Even : " + number.checkEven(a));

}

main();

function vowel() {

    let str = prompt("Enter String : ");

    let ans = string.countVowel(str);

    string.showmsg("Total Vowels : " + ans);
}

vowel();
async function m1()
{
    let data =await fatchController.getallUsers()
    console.log(data)

}
m1()
