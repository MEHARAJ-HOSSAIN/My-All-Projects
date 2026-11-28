//clock
const main=document.getElementById("container");
const hour=document.getElementById("hour");
const minute=document.getElementById("minute");
const second=document.getElementById("second");
const date=document.getElementById("date");
const day=document.getElementById("day");
const year=document.getElementById("year");
const month=document.getElementById("month");

setInterval(()=>{
    let time=new Date();
    let h=String(time.getHours());
    let m=String(time.getMinutes());
    let s=String(time.getSeconds());
    let M=time.getMonth()+1;
    let d=time.getDay();
    let D=String(time.getDate());
    let y=String(time.getFullYear());
    hour.innerHTML=h.padStart(2,"0");
    minute.innerHTML=m.padStart(2,"0");
    second.innerHTML=s.padStart(2,"0");
    date.innerHTML=D.padStart(2,"0");
    year.innerHTML=y;
    switch(d){
    case 1:day.innerHTML="(Monday)";
    break;
    case 2:day.innerHTML="(Tuesday)";
    break;
    case 3:day.innerHTML="(Wednesday)";
    break;
    case 4:day.innerHTML="(Thursday)";
    break;
    case 5:day.innerHTML="(Friday)";
    break;
    case 6:day.innerHTML="(Saturday)";
    break;
    case 7:day.innerHTML="(Sunday)";
    break;
    }
    switch(M){
    case 1:month.innerHTML="January-";
    break;
    case 2:month.innerHTML="February-";
    break;
    case 3:month.innerHTML="March-";
    break;
    case 4:month.innerHTML="April-";
    break;
    case 5:month.innerHTML="May-";
    break;
    case 6:month.innerHTML="June-";
    break;
    case 7:month.innerHTML="July-";
    break;
    case 8:month.innerHTML="August-";
    break;
    case 9:month.innerHTML="September-";
    break;
    case 10:month.innerHTML="October-";
    break;
    case 11:month.innerHTML="Novemeber-";
    break;
    case 12:month.innerHTML="December-";
    break;
    }
},999);

//swap colour modes
const red=document.getElementById("mode1");
const blue=document.getElementById("mode2");
const green=document.getElementById("mode3");
const yellow=document.getElementById("mode4");

red.onclick=function(){
    main.style.setProperty("--mainBackground","rgb(205, 47, 47)");
    main.style.setProperty("--firstboxBackground","rgb(255, 103, 103)");
    main.style.setProperty("--profileColor","rgb(255, 162, 162)");
};
blue.onclick=function(){
    main.style.setProperty("--mainBackground","rgb(21, 131, 183)");
    main.style.setProperty("--firstboxBackground","rgb(98, 195, 240)");
    main.style.setProperty("--profileColor","rgb(149, 221, 255)");
};
green.onclick=function(){
    main.style.setProperty("--mainBackground","rgb(24, 161, 61)");
    main.style.setProperty("--firstboxBackground","rgb(101, 254, 142)");
    main.style.setProperty("--profileColor","rgb(150, 253, 177)");
};
yellow.onclick=function(){
    main.style.setProperty("--mainBackground","rgb(232, 113, 21)");
    main.style.setProperty("--firstboxBackground","rgb(255, 194, 103)");
    main.style.setProperty("--profileColor","rgb(255, 186, 133)");
};
