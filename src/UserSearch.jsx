import { useState } from "react";
import User from "./User";

export const UserSearch = ({ username }) => {
  const [searchUsername, setSearchUsername] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSearchUsername(event.target[0].value);
  };

  return (
    <>
    
    <div>
     
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Enter your Name:</label>
          <input
            type="text"
            value={searchUsername}
            placeholder="Enter Name"
            id="name"
            name="name"
            onChange={(event) => setSearchUsername(event.target.value)}
          />
        </div>
        <div>
         <button type="submit" className="btn btn-primary">getuser</button>
        </div>
      </form>
    </div>
    <div>
       {searchUsername && <User username={searchUsername} />}
    </div>
    </>
  )
};