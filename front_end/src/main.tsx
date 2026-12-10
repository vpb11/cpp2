import { createRoot } from 'react-dom/client'
import { Route, Switch } from "wouter";
import './index.css'

createRoot(document.getElementById('root')!).render(
  <Switch>
    <Route path={"/test"}>
      <div className="">
        
      </div>
    </Route>
  </Switch>
)
