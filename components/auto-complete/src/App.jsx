import { useState , useMemo, useRef } from 'react'
import './App.css'

const cities = ['Chennai','Bangalore','Delhi'];

const debounce = (fn,delay)=>{
  let timeOut = null;
  return function(...args)
  {
    clearTimeout(timeOut);
    timeOut = setTimeout(()=>{
      fn(...args)
    },delay);
  }
}

function App() {
    const [serachValue,setSeachValue]= useState('');
    const [ isResultDisplayed,setIsResultsDisplayed]= useState(false);

    const debouncedFn = useRef(
      debounce((value) => {
        setSeachValue(value);
        setIsResultsDisplayed(true);
      }, 300)
    ).current;
  
    const handleChange = (e) => {
      const value = e.target.value; // ✅ extract immediately
      debouncedFn(value);
    };
  
  

    const handleOnClick = (e) =>{
      const { val } = e.target.dataset;
      setSeachValue(val);
      setIsResultsDisplayed(false);
    }

    const searchResults = useMemo(()=>{
      if(serachValue==='') return [];
      return cities.filter((city)=> city.toLowerCase().includes(serachValue.toLowerCase()));
    },[serachValue]);

  return (
    <div className='main-container'>
        <input value={serachValue} onChange={handleChange}></input>
        {isResultDisplayed && <ul className='results' onClick={handleOnClick}>
            {
              searchResults.map((result)=><li id={result} data-val={result}>{result}</li>)
            }
        </ul>}
    </div>
  )
}

export default App
