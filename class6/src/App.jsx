import { use, useState } from "react";

const App = () => {
  let [type, setType] = useState("");
  let [email, setEmail] = useState("");

  let [allUser, setAllUser] = useState([]);

  return (
    <div className="box">
      <form
        onSubmit={(e) => {
          e.preventDefault();

          setAllUser([...allUser, { type, email }]);

          setType("");
          setEmail("");
        }}
      >
        <input
          value={type}
          required
          onChange={(e) => {
            setType(e.target.value);
          }}
          type="text"
          placeholder="Enter name"
        ></input>

        <input
          value={email}
          required
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          type="text"
          placeholder="Enter email"
        ></input>

        <button>Submit</button>
      </form>

      {allUser.map(function (elem, idx) {
        return (
          <h4 key={idx}>
            {elem.type}, {elem.email}
          </h4>
        );
      })}
    </div>
  );
};

export default App;
