import React from "react";

//error boundaries must be class components
//ErrorBoundary is the child function 
//React.Component is the parent
class ErrorBoundary extends React.Component {
    constructor(props){
        super(props);
        this.state ={hasError : false} //tract error state
    }
    static getDerivedStateFromError(error){
        //update state when an error is caught
        return {hasError:true}
    }
    componentDidCatch(error,info){
        //log the error to an external service
        console.error("Error caught by ErrorBoundary:", error, info);
    }
    render(){
        //this decides what UI to show
        if(this.state.hasError){
            //if error happened
            return <h2>Something went wrong...</h2>
            //show this message instead of crashing
        }
        return this.props.children;//if noe error render children normally
        //props.children = whatever you wrapped inside <ErrorBoundary>
    }
}

export default ErrorBoundary;