import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css"


const App = ()=>{
    const [advice, setAdvice]=useState('')

    useEffect(()=>{
        fetchAdvice();
    },[])

    const fetchAdvice = ()=>{
    axios.get("	https://api.adviceslip.com/advice")
    .then((response)=>{
        const {advice}=response.data.slip;
        setAdvice(advice)
        
    })
    .catch((error)=>{
        console.log(error)
    })
    }

    return (<div className="app">
            <div className="card">
                <h1 className="heading">{advice}</h1>
                <div className="button-container">
                    <button onClick={fetchAdvice}>
                        <span>Give Me Advice</span>
                    </button>
                </div>
                
            </div>
        </div>)
    
}


export default App;

