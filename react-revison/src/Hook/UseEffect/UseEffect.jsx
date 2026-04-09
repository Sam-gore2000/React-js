
import React, { useEffect, useState } from 'react';

function UseEffect() {
  const [data, setData] = useState([]); 

  const main = async () => {
    try {
      let res = await fetch('https://jsonplaceholder.typicode.com/posts');
      let result = await res.json();
      setData(result); 
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    main();
  }, []);

  return (
    <div>
      <ul>
        {data.map((value) => (
          <li key={value.id}>{value.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default UseEffect;

// import React, { useEffect, useState } from 'react'

// function UseEffect() {
//   const [count, setCount] = useState(1);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCount(prev => prev + 1);   
//     }, 1000);
 
//     return () => clearInterval(timer); 
//   }, []);  

//   return (
//     <div>
//       <h1>Count Time</h1>
//       <p>{count}</p>
//     </div>
//   );
// }

// export default UseEffect;
