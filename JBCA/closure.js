 let global= 47

    function hello(){

        let global =30;

        function greet(){
           
            function home(){
                 console.log(global);
            }
            home();
        }
          greet();
        
    }
    hello();
  
    
 
