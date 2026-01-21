import React, { useState } from "react";

const App = () => {
  let [naam, setNaam] = useState("");
  let [email, setEmail] = useState("");
  let [profile, setProfile] = useState("");

  let [allUser, setAllUser] = useState([]);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log(naam, email, profile);

          setAllUser([...allUser, { naam, email, profile}]);

          setNaam("");
          setEmail("");
          setProfile("");
        }}
      >
        <input
          value={naam}
          required
          onChange={(e) => {
            setNaam(e.target.value);
          }}
          type="text"
          placeholder="Enter Name"
        ></input>

        <input
          value={email}
          required
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          type="text"
          placeholder="Enter Email"
        ></input>

        <input
          value={profile}
          required
          onChange={(e) => {
            setProfile(e.target.value);
          }}
          type="text"
          placeholder="Enter profile"
        ></input>

        <button>Submit</button>
      </form>

      {allUser.map(function (elem, idx) {
        return (
          <div key={idx}>
            <h4>{elem.naam}</h4>
            <p>{elem.email}</p>
            <p>{elem.profile}</p>
          </div>
        );
      })}
    </div>
  );
};

export default App;
