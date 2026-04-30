import { useCallback, useState } from "react";

export default function Profile() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button Clicked");
  }, []);

  return (
    <div>
      <h2>Profile Page</h2>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => setCount(count + 1)}>Count {count}</button>
    </div>
  );
}