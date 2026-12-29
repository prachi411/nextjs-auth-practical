
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 border rounded-lg">
      <h2 className="text-xl font-bold">
        Counter: {count}
      </h2>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
      >
        Increment
      </button>

      <button
        onClick={() => setCount(count - 1)}
        className="bg-red-600 text-white px-4 py-2 rounded mt-3 ml-2"
      >
        Decrement
      </button>
    </div>
  );
}
