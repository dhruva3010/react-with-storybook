import React from 'react'
import Button from './components/Button'
import Card from './components/Card'
import Header from './components/Header'

function App() {
  return (
    <div className="App">
      <Header title="Welcome to React + Storybook" />
      <Card 
        title="Getting Started"
        content="This is a basic React application with Storybook integration. Check out the components in the stories!"
      />
      <Button 
        variant="primary" 
        onClick={() => alert('Hello from React!')}
      >
        Click me!
      </Button>
    </div>
  )
}

export default App
