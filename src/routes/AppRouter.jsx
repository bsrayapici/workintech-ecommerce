import { BrowserRouter, Switch, Route } from "react-router-dom";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import Home from "../pages/Home";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Header />
      <Switch>
        <Route exact path="/" component={Home} />
      </Switch>
      <Footer />
  </BrowserRouter>
  );
};

export default AppRouter;