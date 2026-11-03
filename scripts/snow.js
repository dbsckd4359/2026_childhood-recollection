//보류
function  initSnow(){
let snowArr =[];

let snow_cnt = 4000;
let area = 60;


snowArr = new Float32Array[snow_cnt * 4]; 

for(let i=0; i< snow_cnt ;i++){

     rainArr[i*4 + 0] = (Math.random() - 0.5) * area;  
        rainArr[i*4 +1] =   Math.random() * area;
         rainArr[i*4 +2] = (Math.random() - 0.5) * area;
          rainArr[i*4 +3] =15 + Math.random() * 10;  //낙하속도
}
return  snowArr;   
}
       