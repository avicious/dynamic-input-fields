import { useState } from "react";
import { Trash2, Plus } from "lucide-react";

const App = () => {
  const [inputFields, setInputFields] = useState([
    { value: "", id: crypto.randomUUID() },
  ]);

  const handleValueChange = (id, event) => {
    const nextFields = inputFields.map((field) => {
      if (field.id === id) {
        return { ...field, value: event.target.value };
      }
      return field;
    });
    setInputFields(nextFields);
  };

  const handleAddFields = () => {
    setInputFields((prev) => [...prev, { value: "", id: crypto.randomUUID() }]);
  };

  const handleRemoveFields = (id) => {
    setInputFields((prev) => prev.filter((field) => field.id !== id));
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Dynamic Input Fields</h1>

        {inputFields.map(({ value, id }) => (
          <div key={id} className="input-container">
            <input
              type="text"
              placeholder="Enter a value"
              value={value}
              onChange={(e) => handleValueChange(id, e)}
            />

            <button
              className="delete-btn"
              disabled={inputFields.length === 1}
              onClick={() => handleRemoveFields(id)}
            >
              <Trash2 />
            </button>
          </div>
        ))}

        <button className="add-btn" onClick={handleAddFields}>
          <Plus />
        </button>
      </div>
    </div>
  );
};

export default App;
