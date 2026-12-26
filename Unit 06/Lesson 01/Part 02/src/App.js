import logo from './logo.svg';
import './App.css';
import ArraySome from './components/ArraySome';
import ArrayEvery from './components/ArrayEvery';
import ArraySort from './components/ArraySort';
import ArraySlice from './components/ArraySlice';
import ArraySplice from './components/ArraySplice';
import ArrayFlat from './components/ArrayFlat';
import ArrayFlatMap from './components/ArrayFlatMap';

function App() {

  const names = [
    "Alice",
    "Bob",
    "Charlie",
    "David",
    "Eve",
    "Frank",
    "Grace",
    "Hannah",
    "Ivy",
    "Jack"
  ];

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        {/* <ArraySome nameList={names} /> */}
        {/* <ArrayEvery nameList={names} /> */}
        {/* <ArraySort nameList={names} /> */}
        {/* <ArraySlice nameList={names} /> */}
        {/* <ArraySplice nameList={names} /> */}
        {/* <ArrayFlat nameList={names} /> */}
        <ArrayFlatMap nameList={names} />
      </header>
    </div>
  );
}

export default App;
