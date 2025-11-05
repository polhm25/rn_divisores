# Divisor Calculator - React Native App

A simple React Native application built with Expo and TypeScript that calculates and displays all divisors of a positive integer.

## 🎯 Purpose

This is a learning project demonstrating:
- React Native component structure
- State management with `useState`
- Input validation and error handling
- Modal dialogs and list rendering
- TypeScript type safety
- Native UI styling with `StyleSheet`

## 📱 Features

- **Input Validation**: Accepts only positive integers (0-9 digits)
- **Divisor Calculation**: Computes all divisors of the entered number
- **Modal Display**: Shows results in an animated modal with a 5-column grid layout
- **Error Handling**: Displays alerts for invalid inputs
- **Cross-Platform**: Works on iOS, Android, and Web

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your platform:
   - **Android**: Press `a` or run `npm run android`
   - **iOS**: Press `i` or run `npm run ios`
   - **Web**: Press `w` or run `npm run web`

## 📂 Project Structure

```
tutorial_11/
├── App.tsx                 # Main application component
├── components/
│   └── CajaDivisor.tsx    # Divisor item component
├── utils/
│   └── Funciones.ts       # Business logic functions
├── assets/                 # App icons and splash screens
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
└── app.json               # Expo configuration
```

## 🔍 How It Works

### 1. User Input
The app displays a text input field where users enter a positive integer and press the "Aceptar" (Accept) button.

### 2. Input Validation
The `toEnteroPositivo()` function validates the input:
- Uses regex `/^\d+$/` to check if the string contains only digits
- Returns an object with `valor` (the parsed number) and `exito` (success flag)
- Shows an error alert if validation fails

### 3. Divisor Calculation
The `calcularDivisores()` function finds all divisors:
- Iterates from 1 to n-1
- Checks if the number divides evenly (no remainder)
- Collects all divisors in an array

### 4. Results Display
A modal displays the divisors in a 5-column grid:
- Each divisor appears in a red box (CajaDivisor component)
- Users tap the upper area to close the modal
- The modal slides up from the bottom

## 💡 Learning Concepts

### State Management
```typescript
const [texto, setTexto] = useState("")                    // User input
const [listaDivisores, setListaDivisores] = useState([])  // Results
const [modalVisible, setModalVisible] = useState(false)   // Modal control
```

### Type Safety
```typescript
type CajaDivisorProps = {
  item: number
}
// Ensures CajaDivisor only receives a number
```

### Conditional Rendering
```typescript
{
  modalVisible && (
    <Modal>
      {/* Modal only renders when modalVisible is true */}
    </Modal>
  )
}
```

### List Rendering with FlatList
```typescript
<FlatList
  data={listaDivisores}
  renderItem={CajaDivisor}
  keyExtractor={numero => numero.toString()}
  numColumns={5}
/>
```
- `data`: Array of divisors to display
- `renderItem`: Component to render each item
- `keyExtractor`: Unique key for each list item
- `numColumns`: Display in a grid with 5 columns

### Styling with StyleSheet
```typescript
const styles = StyleSheet.create({
  // Optimized styles for React Native
  // Uses flexbox for responsive layouts
})
```

## 🎨 UI/UX Details

- **Background**: Light blue (#e6f0ff) for a friendly appearance
- **Input Box**: White background with shadow effect
- **Primary Button**: Blue (#4a90e2) with press feedback (opacity change)
- **Result Boxes**: Red (#d32f2f) background with white text
- **Modal**: Slides from bottom with semi-transparent overlay

## 🧮 Example Usage

1. Launch the app
2. Enter a number like `12`
3. Tap "Aceptar"
4. See divisors: `1, 2, 3, 4, 6` displayed in red boxes
5. Tap the dark overlay to close the modal

## 🔧 Technologies

- **React Native**: Cross-platform mobile UI framework
- **Expo**: Development platform and toolkit
- **TypeScript**: Adds static type checking to JavaScript
- **React 19.1.0**: Latest React version with modern hooks

## 📝 License

This is a learning project. Feel free to modify and extend it!
