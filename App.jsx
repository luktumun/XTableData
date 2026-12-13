import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [inputs, setInputs] = useState({ place: "", name: "", age: "" });
  const [people, setPeople] = useState([]);
  const nextId = useRef(0);

  function handleChange(event) {
    const { name, value } = event.target;
    setInputs((current) => ({ ...current, [name]: value }));
  }

  function handleAdd(event) {
    event.preventDefault();

    const place = inputs.place.trim();
    const name = inputs.name.trim();
    const age = inputs.age.trim();

    if (!place || !name || !age) {
      return;
    }

    setPeople((current) => [
      ...current,
      { id: nextId.current++, place, name, age },
    ]);
    setInputs({ place: "", name: "", age: "" });
  }

  function handleClear() {
    setInputs({ place: "", name: "", age: "" });
  }

  function handleRemove(id) {
    setPeople((current) => current.filter((person) => person.id !== id));
  }

  return (
    <main className="people-app">
      <h1>Add People to Table</h1>
      <p className="subtitle">Enter Place, Name, and Age, then click Add.</p>

      <form className="people-form" onSubmit={handleAdd}>
        <label>
          Place
          <input
            name="place"
            value={inputs.place}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Name
          <input
            name="name"
            value={inputs.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Age
          <input
            name="age"
            type="number"
            value={inputs.age}
            onChange={handleChange}
            required
          />
        </label>
        <div className="form-actions">
          <button type="submit">Add</button>
          <button type="button" className="secondary-button" onClick={handleClear}>
            Clear
          </button>
        </div>
      </form>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th scope="col">Place</th>
              <th scope="col">Name</th>
              <th scope="col">Age</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {people.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  No entries yet. Add your first row!
                </td>
              </tr>
            ) : (
              people.map((person) => (
                <tr key={person.id}>
                  <td>{person.place}</td>
                  <td>{person.name}</td>
                  <td>{person.age}</td>
                  <td>
                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => handleRemove(person.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default App;
