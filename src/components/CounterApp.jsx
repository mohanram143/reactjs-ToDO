import React, { useState } from 'react'

const CounterApp = () => {


    let [count,setCount] = useState(0);

    function handleIncrease(){
        setCount((mohan) => mohan+1 );
        setCount((mohan) => mohan+1 );
        setCount((mohan) => mohan+1 );

        //setCount (count + 1)
    }
    function handleDecrease(){
        // setCount ( count - 1 )

        setCount((mohan ) => mohan-1);
        setCount((mohan ) => mohan-1);
        setCount((mohan ) => mohan-1);
        
    }
    let userName = "mohan"

    let message;
       
    if ( count < 10 ){
        message = (
            <p>hello now u under 10% discount </p>
        )
        
    }
    else if(count >= 10){
        message = (
            <h1>U  got 10% discount</h1>
        )
    }


  return (
   <div>
    <h2> COUNTER APPLICATION - {count} </h2>

   <div>
        <button onClick={ handleIncrease } >Increase </button>
         {/*ternary operator start */}
         {message}

        { count >=10 ? <p>You have unlocked 10% discount 🎉 {count} </p> : <p> click 10 time untill no discount</p> }
         {/*ternary operator end */}
     


    </div>
    
    {/*logical operator AND  start */}
    {
        count >=20 && <p>You Have unlocked 20% discount clicked- {count}</p> 
    }

    
    <button onClick={ handleDecrease } >Decrease </button>

   </div>
    

  )
}

export default CounterApp


























    //HOOKS useState 

//     let [count,setCount] = useState(0);

//     function handleIncrease(){
//         setCount((mohan) => mohan+1 );
//         setCount((mohan) => mohan+1 );
//         setCount((mohan) => mohan+1 );

//         //setCount (count + 1)
//     }
//     function handleDecrease(){
//         // setCount ( count - 1 )

//         setCount((mohan ) => mohan-1);
//         setCount((mohan ) => mohan-1);
//         setCount((mohan ) => mohan-1);
        
//     }
//     let userName = "mohan"

    
//   return (
//    <div>
//     <h2> COUNTER APPLICATION - {count} </h2>
   
//     <button onClick={ handleIncrease } >Increase </button> 
//     <button onClick={ handleDecrease } >Decrease </button>

//    </div>
    

//   )
// }

// export default CounterApp