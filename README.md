# Dynamic Input Fields

A lightweight, accessible, and reactive dynamic form component built with **React** and **Lucide React** icons. This component allows users to add, edit, and remove text inputs dynamically while maintaining stable state management.

## Live Demo

**Check out the live version of this project here:** [avicious.github.io/dynamic-input-fields/](https://avicious.github.io/dynamic-input-fields/)

## Features

- **Add/Remove Dynamically:** Add as many rows as needed.
- **Stable State Management:** Uses unique ID tracking instead of array indices to prevent reconciliation bugs.
- **Accessible UI:** Built-in protection to prevent deleting the last remaining input.
- **Clean Styling:** Structured for easy CSS customization or Tailwind integration.

## Installation

Ensure you have the required icon library installed:

```bash
npm install lucide-react
# or
yarn add lucide-react
```

## Usage

Simply import the component and drop it into your React application:

```javascript
import DynamicInputs from './components/DynamicInputs';

function App() {
  return (
    <div className="App">
      <DynamicInputs />
    </div>
  );
}
```
