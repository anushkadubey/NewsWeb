import './App.css';

import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import {HashRouter, Switch, Route} from "react-router-dom";
import LoadingBar from 'react-top-loading-bar'

const App = () => {

  const apiKey="d286f6ed01334582a46cc8a9e7121b05";
  //apiKey=process.env.REACT_NEWSAPP_API_KEY;

  const [progress, setProgress] = useState(0);

    return (
      <div>
        <HashRouter>
        <Navbar/>
        <LoadingBar
        height={5}
        color="#95b3b9"
        progress={progress} />
        <Switch>
          <Route exact path="/"><News setProgress =  {setProgress}  apiKey={apiKey}  pageSize={6} country="us" category="general" /></Route>
          <Route exact path="/business"><News setProgress =  {setProgress}  apiKey={apiKey} key="business" pageSize={6} country="us" category="business" /></Route>
          <Route exact path="/entertainment"><News setProgress =  {setProgress}  apiKey={apiKey} key="entertainment" pageSize={6} country="us" category="entertainment" /></Route>
          <Route exact path="/general"><News setProgress =  {setProgress}  apiKey={apiKey} key="general" pageSize={6} country="us" category="general" /></Route>
          <Route exact path="/health"><News setProgress =  {setProgress}  apiKey={apiKey} key="health" pageSize={6} country="us" category="health" /></Route>
          <Route exact path="/science"><News setProgress =  {setProgress}  apiKey={apiKey} key="science" pageSize={6} country="us" category="science" /></Route>
          <Route exact path="/sports"><News setProgress =  {setProgress}  apiKey={apiKey} key="sports" pageSize={6} country="us" category="sports" /></Route>
          <Route exact path="/technology"><News setProgress =  {setProgress}  apiKey={apiKey} key="technology" pageSize={6} country="us" category="technology" /></Route>
        </Switch>
        </HashRouter>
      </div>
    )
}

export default App;

