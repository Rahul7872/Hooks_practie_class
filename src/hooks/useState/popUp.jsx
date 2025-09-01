import React, { useState } from 'react';

export default function SimplePopup() {
  const [text, setText] = useState('');
  
  const onChangeFun = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = () => {
   alert(text);
   setText("")
  };

  return (
    <div>
      <input type="text" onChange={onChangeFun} value={text} />
      <button onClick={handleSubmit}>submit</button>
      </div>
  );
}


