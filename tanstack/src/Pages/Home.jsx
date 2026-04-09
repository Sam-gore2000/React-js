import React, { useEffect, useState } from 'react';
import { getNewData } from './Api';

function Home() {
  const [data, setData] = useState([]);
  const getData = async () => {
    let res = await getNewData();
   
    console.log(data);
    setData(res.data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
  <h2>This is the Home Page</h2>

  {data.map((item) => {
    const { title, body, id } = item;
    return (
      <div key={id}>
        <h3>{title}</h3>
        {/* <p>{body}</p> */}
      </div>
    );
  })}
</div>

  );
}

export default Home;
