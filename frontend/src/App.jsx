import {Routes, Route} from 'react-router-dom'
import Page from './Page';
import Post from './Post';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Page/>} />
      <Route path='/post' element={<Post/>} />
    </Routes>
  );
};

export default App;
