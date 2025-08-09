import { useState, useEffect } from "react";

/** Custom hook for localStorage.
 *
 * This creates `item` as state and look in localStorage for current value
 * (starting with `firstValue` if not found)
 *
 * When `item` changes, effect re-runs:
 * - if new state is null, removes from localStorage
 * - else, updates localStorage
 *
 * To clear, set state to null.
 *
 * Example of use:
 *
 * function ComponentThatUsesLocalStorage() {
 *   const [name, setName] = useLocalStorage("name");
 *   const [token, setToken] = useLocalStorage("token");
 *   ...
 * }
 */

function useLocalStorage(key, firstValue = null) {
  const [item, setItem] = useState(firstValue);

  useEffect(
    function setKeyInLocalStorage() {
      console.debug("hooks useLocalStorage useEffect", "item=", item);

      if (item === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, item);
      }
    },
    [key, item]
  );

  useEffect(
    function getKeyFromLocalStorage() {
      console.debug("hooks useLocalStorage useEffect");
      setItem(localStorage.getItem(key) || firstValue);
    },
    [key, firstValue]
  );

  return [item, setItem];
}

export default useLocalStorage;
