import React from 'react';
import logo from './logo.svg';
import './App.css';

import DataChartSample from './DataChartSample';  // MyDataChartコンポーネントをインポートする。

function App() {
  return (
    <div className="App">
      <DataChartSample />
      <div>
        *データソース:
        総務省 平成27年国勢調査 最終報告書「日本の人口・世帯」統計表 より
      </div>
    </div>
  );
}

export default App;
