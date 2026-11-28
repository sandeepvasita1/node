const mathop=require("./second.js")
const prompt=require("prompt")
var start //="y"
prompt.start();
  
prompt.get(['a', 'b'], function (err, result) {
    if(!err){
        do
        {
            console.log("enter choice for calculation:")
            console.log("1 for add:")
            console.log("2 for sub:")
            console.log("3 for mul:")
            console.log("4 for div:")
            prompt.get(['ch'],function(err1,result1){
                if(!err1){
                    let n=parseInt(result1.ch)
                    switch (n) {
                    case 1:
                        mathop.add(result.a,result.b)
                        break;
                    case 2:
                        mathop.sub(result.a,result.b)
                        break;
                    case 3:
                        mathop.mul(result.a,result.b)
                        break;
                    case 4:
                        mathop.div(result.a,result.b)
                        break;
                
                    default:
                        console.log("invalid number")
                        break;
                    }
                }
                prompt.get(['s'],function(err2,result2){
                    start=result2.s
                })
            })
        }while(start=="y")
        }
  });