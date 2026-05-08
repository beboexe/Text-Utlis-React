import React,  {useState} from 'react'
import './style.css'

export default function TextForm(props) {
  const handleupClick= () =>{
    // console.log("the button was clicked"+ text);
    let newText = text.toUpperCase();
    setText(newText);
  }
  const handlelowercase= () =>{
    let neWText = text.toLowerCase();
    setText(neWText);
  }

  const removespace= () =>{
   let newString = text.replace(/\s+/g,' ').trim();
    setText(newString);
  }
   const clearText= () =>{
   let newString = "";
    setText(newString);
  }

//   const correctText=() => {
// //  let newspell= text.correctText();
//  setText(newspell);
//   }

    const copyText = () => {
      navigator.clipboard.writeText(text);
    }

    const onUpChange= (event) =>{
    // console.log("On change");
    setText(event.target.value);
  }
  const [text, setText]= useState("");
  return (
    <>
    <div className='container'>
        <h2>{props.heading}</h2>
      <div className="mb-3">
        <textarea className="form-control" value={text} onChange={onUpChange} style={{ backgroundColor: props.mode === 'grey' ? 'grey' : 'white' }} id="mybox" rows="8"></textarea>
       </div>
    <nav className="buttons">
         <button className="btn-primary" onClick={handleupClick}>
           Convert to Uppercase
       </button>
       <button className="btn-secondary" onClick={handlelowercase}>
        Convert to lowercase
        </button>

        <button className="remove-space" onClick={removespace}>Remove extra spaces</button>
        <button className="copytext" onClick={copyText}>Copy Text</button>
        <button className="cleartext" onClick={clearText}>Clear Text</button>

         

        {/* <button className="correct-spell" onClick={correctText}>Correct Text</button> */}
    </nav>
    </div>
    <div className="container my-2">
      <h1>Your summary here</h1>
      <p>{text.split(" ").filter((element)=>{return element.length !== 0}).length} words and {text.length} characters</p>
      <p> {0.008* text.split(" ").filter((element)=>{return element.length !== 0}).length} Minutes to read</p>

      <h2>Preveiw</h2>
      <p>{text}</p>
    </div>
    </>

  )
}
