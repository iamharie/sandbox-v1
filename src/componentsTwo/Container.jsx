import { useState } from "react";

function Container() {
  const [name, setName] = useState("");
  return (
    <div>
      <input type="text" onChange={(e) => setName(e.target.value)} />
      <p>Entered value: {name}</p>
    </div>
  );
}

export default Container;
