import People from "./components/People";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getData } from "./features/people/peopleSlice";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getData());
  }, []);
  return <People />;
};

export default App;
