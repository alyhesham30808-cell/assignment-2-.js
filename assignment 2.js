//Question 1:

//function showpath() {
//console.log({
//File:__filename,
//Dir:__dirname

//});

//}
//showpath();
//======================================================
//Question 2:

//const path = require("path");
//function getFilename(filepath) {
//return path.basename(filepath);

//}
//console.log(getFilename("/user/files/report.pdf"));
//=======================================================
// Question 3:

// const path = require("path");
// function buildpath(obj) {
//     return path.join(obj.dir, obj.name+obj.ext);
// }
// console.log(buildpath({
//     dir: "/folder",
//     name: "app",
//     ext: ".js"
// }));
//=======================================================
// Question 4:

// const path = require("path");
// function getExtension(filepath) {
//     return path.extname(filepath);
// }
// console.log(getExtension("docs/readme.md"));
//=======================================================
// Question 5:

//  const path = require("path");
//  function getfileinfo(filepath) {
//      const parsed = path.parse(filepath);
//      return { name: parsed.name, ext: parsed.ext };
//  }
// console.log(getfileinfo("/home/app/main.js"));
//========================================================
// Question 6:

//  const path = require("path");
//  function isAbsolutePath(filepath) {
//     return path.isAbsolute(filepath);
//  }
// console.log(isAbsolutePath("/home/user/file.txt"));
//=========================================================
// Question 7:

//   const path = require("path");
//   function joinpaths(...segments) {

//     return path.join(...segments);
//   }
//   console.log(joinpaths("src", "components", "App.js"));
//=========================================================
// Question 8:

//  const path = require("path");
//  function resolvepath(filepath) {
//         return path.resolve(filepath);
//  }
//  console.log(resolvepath("./index.js"));
//=========================================================
// Question 9:

//   const path = require("path");
//   function jointwopaths(path1, path2) {
//     return path.join(path1, path2);
//   }
//   console.log(jointwopaths("/folder1", "folder2/file.txt"));
//==============================================================
// Question 10:

// const fs = require("fs");
//  function deletefile(filepath) {
//     fs.unlink(filepath, (err)=>{
// if(err){

// console.log(err);
// }
// else{
// console.log("File deleted successfully");
// }

//     });
// }
// deletefile("/path/to/file.txt");
//==============================================================
// Question 11:

//  const fs = require("fs");
//  function createfolder(){
// fs.mkdirSync("myfolder");
// console.log("success");
//  }
//  createfolder();
//==============================================================
// Question 12:

// const EventEmitter = require("events");
// const myEmitter = new EventEmitter();

// myEmitter.on("start", ()=> {
//     console.log("Welcome event triggered!");
// });
// myEmitter.emit("start");
//==============================================================
// Question 13:

// const EventEmitter = require("events");
// const myEmitter = new EventEmitter();

// myEmitter.on("loggin", (username) => {
//     console.log("user logged in:" + username);
// });
// myEmitter.emit("loggin", "Ahmed");
//==============================================================
// Question 14:

// const fs = require("fs");
// function readFile() {
//     const data = fs.readFileSync("./notes.txt", "utf8");
//     console.log(data);
// }
// readFile();
//==============================================================
// Question 15:

//  const fs = require("fs");
//  function writefile() {
//     fs.writeFile("./async.txt", "Async save", (err) => {
//         if (err) {
//             console.log(err);
//         } else {
//             console.log("File saved successfully!");
//         }
//     });
// }
// writefile();
//===============================================================
// Question 16:

//    const fs = require("fs");
//    function checkDirectory(dirpath) {
//      return fs.existsSync(dirpath);
//    }
//    console.log(checkDirectory("./notes.txt"));
//===============================================================
// Question 17:

// const os = require("os");
// function getSystemInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }
// console.log(getSystemInfo());
//===============================================================
// Question 18:

// const fs = require("fs");
// function readfile() {
//     const readstream = fs.createReadStream("./big.txt");
// readstream.on("data", (chunk) => {
// console.log(chunk.toString());
// });
// }
// readfile();
//================================================================
// Question 19:

//  const fs = require("fs");
//  function copyFile() {
//     const readstream = fs.createReadStream("./source.txt");
//     const writestream = fs.createWriteStream("./dest.txt");
//     readstream.pipe(writestream);
//     writestream.on("finish", () => {
//         console.log("File copied using streams");
//     });
//  }
//  copyFile();
//================================================================
// Question 20:

// const fs = require("fs");
// const zlib = require("zlib");
// const {pipeline} = require("stream");
// ????????
//==================================================================  
// part 2:
// 1-????
// 2-????
// 3-????
// 4-????
// 5-????
//===================================================================