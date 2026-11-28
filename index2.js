// const numberController = require("./controllers/numbercontroller");
// const stringcontroller = require("./controllers/stringcontroller");
const prompt = require("prompt-sync")();
const fetchController = require("./controllers/fatchcontrolles");
let num=parseInt(prompt("enter id between 1 to 10"))
async function m1() {
  console.log("Enter choice for data:");
  console.log("1 for posts");
  console.log("2 for comments");
  console.log("3 for albums");
  console.log("4 for photos");
  console.log("5 for todos");
  console.log("6 for users");

  let ch = parseInt(prompt("Enter the choice :"));
  switch (ch) {
    case 1:
      let data1 = await fetchController.getallPosts(num);
      console.log(data1);
      break;
    case 2:
      let data2 = await fetchController.getallComments(num);
      console.log(data2);
      break;
    case 3:
      let data3 = await fetchController.getallAlbums(num);
      console.log(data3);
      break;
    case 4:
      let data4 = await fetchController.getallPhotos(num);
      console.log(data4);
      break;
    case 5:
      let data5 = await fetchController.getallTodos(num);
      console.log(data5);
      break;
    case 6:
      let data6 = await fetchController.getallUsers(num);
      console.log(data6);
      break;

    default:
        console.log("invalid choice");
      break;
  }
}
m1();