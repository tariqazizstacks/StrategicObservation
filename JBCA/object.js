 
    // let student={
    //     name:"tariq aziz",
    //     roll:9,
    //     gmail:"aziz@gmail.com"
    // }
    // console.log(student);
    // console.log(typeof student);

    // console.log(student.roll);
    // student.address="peshawar";
    // student.roll=9999;
    // console.log(student);

    // delete student.gmail;
    // console.log(student);

    //if need keys or values so we use as blw and give uus an array
    // console.log(Object.keys(student));
    // console.log(Object.values(student));
    // console.log(Object.entries(student)); //both keys and values

    
    //  let student={
    //     name:"tariq aziz",
    //     roll:9,
    //     gmail:"aziz@gmail.com"
    // }

    // for(let keys in student){
    //     // console.log(keys);
    //     console.log(keys,student[keys]);
        
    // }

    // let [userName, userAge]=student;
    // console.log(userName,userAge);
    
    // let user ={
    //     name:"tariq aziz",
    //     age:20,
    //     email:"abc@gamil.com"
    // }
    // console.log(user);
    // let user2=user;
    // user2.phone=123444555;
    // console.log(user);

    //important arrays getting
    // console.log(Object.keys(user));
    // console.log(Object.values(user));
    // console.log(Object.entries(user));

    // for(let keys in user){
    //     console.log(keys, user[keys]);
    // }


    //****DESTRUCTURING OF OBJECTS****
    // let user ={
    //     name:"tariq aziz",
    //     age:20,
    //     email:"abc@gamil.com"
    // }

    // let name=user.name;
    // let age= user.age;
    // console.log(name, age); //not a good way ,, old way now we use destructuring
    
    // const {name:userName, age:userAge}=user; //updataed values also
    // console.log(userName,userAge);

    //same we doing for an array
    // let arr=[1,2,3,4,5,6,7,8,9,9];
    // const[first,second]=arr;
    // console.log(first,second);
    
    
    //for of loop on object but indirectly 
    // let user ={
    //     name:"tariq aziz",
    //     age:20,
    //     email:"abc@gamil.com"
    // }

    // //for keys
    // let arrfromuser= Object.keys(user);
    // for(let keys of arrfromuser){
    //     console.log(keys);   
    // }

    // //for values
    // for(let values of Object.values(user)){
    //     console.log(values);   
    // }

    // //for entries
    // for(let entry of  Object.entries(user)){
    //     console.log(entry);   
    // }

    // //for entries but with destructuring concept
    // for(let [keys, values] of  Object.entries(user)){
    //     console.log(keys, values);   
    // }



    //funvtion used in a function 
    // let user ={
    //     name:"tariq aziz",
    //     age:20,
    //     email:"abc@gamil.com",
    //     greeting : function(){
    //         console.log(`HEY im ${this.name}`);      
    //     }
    // }
     
    //THIS keyword ka mtlb
    // console.log(user.greeting());

    // let user2={
    //     name:"AHMAD",
    //     age:21
    // }
    // user2.greeting=user.greeting;
    // console.log(user2.greeting());
    


    ////nested object
    let user ={
        name:"tariq aziz",
        age:20,
        email:"abc@gamil.com",
        address:{
            village:"abcc",
            post:"xyz"
        }      
    }
    // console.log(user.address.post);


    //how a user2 copy of user ,,, by changing 2 not change the 1 ,, used spread opertor
    // let user2={...user}
    // user2.name="ALI ALI ALI";
    // console.log(user);
    // console.log(user2);
    
    
    
    
 