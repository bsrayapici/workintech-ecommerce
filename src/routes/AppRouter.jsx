import { BrowserRouter, Switch, Route } from "react-router-dom";
import Header from "../layouts/Header";
import Home from "../pages/Home";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Header />
      <Switch>
        <Route exact path="/" component={Home} />
      </Switch>
    </BrowserRouter>
  );
};

export default AppRouter;