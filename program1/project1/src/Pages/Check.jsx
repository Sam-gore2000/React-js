import React, { useState } from 'react';

function Check() {
  const data = [
    { id: 1, name: 'Data 1' },
    { id: 2, name: 'Data 2' },
    { id: 3, name: 'Data 3' }
  ];

  const [checkedItems, setCheckedItems] = useState(true);

  const handleCheck = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div>
      <h2>Check And Uncheck</h2>
      <ul>
        {data.map((value) => (
          <li key={value.id}>
            {value.name}
            <button onClick={() => handleCheck(value.id)}>
              {checkedItems[value.id] ? '✅ ' : '⭕'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Check;
