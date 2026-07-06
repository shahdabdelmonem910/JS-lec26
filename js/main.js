/*document.querySelector("#demo").onclick = getData

function getData(){
    console.log(123);
}
getData()    
*/

//===================================================

/*
document.querySelector("#demo").onclick = function (){  

    console.log(123);
}
    */
   
//=================================================

/*
document.querySelector("#demo").onclick = function getData(){

    console.log(123);
}

getData();
    */

//===========================================================

//document.querySelector("#demo").addEventListener("submit", getData);

//function getData(event){
   // console.log(123);
   // event.preventDafault();
   // return false;
//}

//============================================================

//var newElement = document.createElement("h4");

//newElement.id = "demo";
//newElement.className = "adel";
//newElement.innerHTML = "hello";

//var x = document.querySelector(".test");

//x.insertBefore(newElement,x.children[1]);
//Document.querySelector(".test").append(newElement);
//document.body.append(newElement);

//================================================================

//document.querySelector("#blue").onclick = function(){
//    document.querySelector("#demo").style.color = "blue";
//}
//document.querySelector("#white").onclick = function(){
 //   document.querySelector("#demo").style.color = "white";
//}
//document.querySelector("#pink").onclick = function(){
//    document.querySelector("#demo").style.color = "pink";
//}

//=================================================

document.querySelectorAll("button").forEach( function (item){
    item.onclick = function(event){
        document.querySelector("#demo").style.color = item.dataset.color;
        document.querySelector("#demo").style.textAlign = item.dataset.align;

    }
})


document.querySelector("#myform").addEventListener("submit",function(event){
    
    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if(works==""){
        alert("Enter Data");
        event.preventDefault();
    }else{

        
        var myLi = document.createElement("li");
        myLi.innerHTML = works;
        result.append(myLi);
        document.querySelector("#works").value = "";
        event.preventDefault();
    }
})

