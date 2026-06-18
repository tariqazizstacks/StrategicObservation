// let array=[1,2,3,4,5,6,7,8,9]
    // for(let i=1;i<=array.length;i++){
    //     console.log(i);
    //}
    // for (let i of array){
    //     console.log(i);
        
    // }

    // let name= "tariqazizkhan";
    // for (let i=0; i<name.length;i++){
    //     console.log(name[i]);
    // }

    ////********interesting*******////
    //non primitive ->objevt=>array --> copy by rference
    // let arr1=[1,2,3,4,5]
    // let arr2=arr1;
    // arr2.push(9999);
    // console.log(arr1);


    //***const arr***//
    // const arr=[1,2,3,4,5]
    // arr.push(7) ;
    // arr[3]=5555;
    // console.log(arr);


    //*****SLICE****//return new array as a result and no change in originol
    // let arr=[33,42,43,54,15,364,447,448]
    // arrNewSLICE=arr.slice(1,4);

    // console.log(arrNewSLICE);
    // console.log(arr);


    //****Splice****//(agr originol aray sy trim krny chahthy hain thu wo bhi chnage hoga unlike slice,,, by splice)
    // let arr=[33,42,43,54,15,364,447,448]
    // arrsplice=arr.splice(1,4);
    // console.log(arrsplice);
    // console.log(arr);//originol array chnaged
    

    ///***spread operator***///
//    let arr1=[1,2,3,4,5]
//    let arr2=[6,7,8,9,10]

//    arr3=[...arr1,...arr2]
//    console.log(...arr3);

//    arr1.push(arr2);
// //    console.log(arr1);

//    let arr5=arr1.concat(arr2);
// //    console.log(arr5);
   
//     let onearray=[1,2,3,4,5,5,5,67]
//     console.log(...onearray);
    

    //******array into string
    let arr=["AZIZ", "AHMAD","TARIZ","AZLAN","RAHIM"]
    // console.log( arr.toString()); //strig
    // console.log( arr.join(" ")); //strig
    
    //other operations are includes(), indexof(),
    //sort(), =>ascending A -Z,a-z.....
    //sort(), =>reverrse order reverae of originol aray

    // arr.sort(); //trick hhhhhhhh
    // arr.reverse();
    // console.log(arr);

    // arrayfornumber=[101,20,42,56,102] //trick jhhhhhhh
    //but but but for number if we want to get a result like maths thne we use an arrow function or function formula imside the sort((a,b)=>a-b);
    // console.log(arrayfornumber.sort());

    //flat( ) an array
    // let array=[3,4,5,[4,5,6,[67,78,89],87,78],98,99]
    // console.log(array.flat());// but it end  only one label means the first not the seocd inner aray ,, for second we should use flat(2),,but for many should use flat(infinity) but it return  NEW ARRAY
    // let flatarray=array.sort(Infinity);
    // console.log(flatarray);
    
    //interesting point is ===arrray isnt aray in javascript but an object becoz its not contagous like real array further we can do or acces or it behaves like the object as for trick given below 
    let arrr=[2,"ali",true,"ahmad",55]
    arrr.name="aziz";
    console.log(arrr);// output is (5) [2, 'ali', true, 'ahmad', 55, name: 'aziz'] hhhh name:aziz add huwa jaisa object behave krtha hain
    
    
    
    
    
    
    
    


    
