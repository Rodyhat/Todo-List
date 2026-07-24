import { useState } from "react";
import Wrapper from "./components/context/Wrapper";
import Form from "./components/Form";
import List from "./components/List";

const App = () => {
 
  return (
    <Wrapper>
      <Form />
      <List/>
    </Wrapper>
  )
}

export default App;