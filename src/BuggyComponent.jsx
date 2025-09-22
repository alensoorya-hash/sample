import React from 'react';


const BuggyComponent=()=>{
    //this component always throws an error
    throw new Error("I crashed!");
    return <h2>This will never render</h2>
}

export default BuggyComponent