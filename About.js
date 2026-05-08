import React from 'react'

export default function About(props) {

  // const [myStyle, setmyStyle] = useState(
  //   {
  //   color: "black",
  //   backgroundColor:'white'
  // });

  let myStyle = { 
   color : props.mode === 'dark' ? 'white' : '#1c275a',
    backgroundColor : props.mode === 'dark' ? '#1c275a' : 'white'
  }



  return (
    <div className="container" style={{color : props.mode === 'dark' ? 'white' : '#1c275a'}}>
      <h1 className='my-2'>About us</h1>
      <div className="accordion" id="accordionExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button" type="button"  style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
       <strong>Text Transformation Tools</strong>
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
       Easily convert your text to UPPERCASE or lowercase, and remove extra spaces with just a click. This helps clean and format your text quickly.
      </div>
    </div>
  </div>
  <div className="accordion-item" style={myStyle}>
    <h2 className="accordion-header">
      <button className="accordion-button collapsed"  style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        <strong>Quick Utility Features</strong>      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
Use handy features like copying the text to clipboard instantly. It's free to use and perfect for students, writers, and professionals.
Copy your text to clipboard with one click — no need to manually select and copy.

Use the app completely free, with no sign-up required.

Built for speed and simplicity — suitable for everyone from students to content creators.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header" style={myStyle}>
      <button className="accordion-button collapsed" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        <strong>Text Summary & Reading Time</strong>
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body" style={myStyle}>
       Know how many words and characters your text has. It also shows you an estimate of the time required to read the content.
       See the total word and character count as you type.

Get an estimate of how long it will take to read your text.

Useful for presentations, blog writing, or staying within word limits.
      </div>
    </div>
  </div>
</div>   
    </div>
  )
}
