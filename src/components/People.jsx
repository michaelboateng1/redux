import Person from "./Person";
import { useSelector, useDispatch } from "react-redux";
import { clearAll } from "../features/people/peopleSlice";

const People = () => {
  const dispatch = useDispatch();
  const data = useSelector((store) => store.people);
  return (
    <main>
      <h1>People List</h1>
      <ul>
        {data.map((person) => (
          <Person {...person} key={person.id} />
        ))}
      </ul>
      <button onClick={() => dispatch(clearAll())}>Clear All</button>
    </main>
  );
};

export default People;
