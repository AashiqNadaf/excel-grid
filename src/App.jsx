import { useState } from 'react';
import './App.css';

const ROWS = 5;
const COLUMNS = 5;

const createGrid = () => {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLUMNS }, () => '')
  );
};

const letterToCol = (l) => l.charCodeAt(0) - 65;
const colToLetter = c => String.fromCharCode(65 + c);
const hasValidExpression = (value) => {
  const tempArr = value?.split('')?.filter(Boolean)?.length;
  return tempArr >= 6 && value?.startsWith('=');
};

function App() {
  const [grid, setGrid] = useState(createGrid());

  const onValueChange = (r, c, value) => {
    setGrid((prev) => {
      const obj = structuredClone(prev);
      obj[r][c] = value;
      if (hasValidExpression(value)) {
        const tempStr = value?.slice(1);
        let expr = tempStr?.split('+');
        expr = expr?.map((ele) => {
          const col = letterToCol(ele[0]?.trim());
          const row = ele?.trim()?.slice(1) - 1;
          return obj[Number(row)][Number(col)];
        });
        obj[r][c] = expr.reduce((acc, ele) => acc + Number(ele), 0);
      }
      return obj;
    });
  };
  return (
    <div className="min-w-screen min-h-screen flex justify-center items-center">
      <div className="min-w-250 flex flex-col">
        <div className="min-w-250 flex flex-row">
        <div className="w-50 border-2 bg-red-400" />
          {Array.from({ length: COLUMNS }, (_, i) => (
            <div key={i} className="w-50 border-2 text-center bg-red-400">
              {colToLetter(i)}
            </div>
          ))}
        </div>
        <div className="min-w-250 flex flex-col">
          {grid?.map((row, r) => (
            <div key={r} className="min-w-250 flex flex-row text-center ">
              <div className="w-50 border-2 bg-red-400">{r + 1}</div>
              {row?.map((cols, c) => (
                <input
                  key={c}
                  className="w-50 border-2 text-center"
                  value={cols}
                  onChange={(e) => onValueChange(r, c, e.target.value)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
