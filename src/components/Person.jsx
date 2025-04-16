import { useDispatch } from "react-redux";
import { removePerson } from "../features/people/peopleSlice";

const Person = ({ id, name }) => {
  const dispatch = useDispatch();

  return <li onClick={() => dispatch(removePerson(id))}>{name}</li>;
};

export default Person;
