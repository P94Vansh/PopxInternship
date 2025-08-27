import Button from './components/Button'
import { NavLink } from 'react-router-dom'

function App() {
  return (
    <main className="fixed bottom-7 left-0 right-0 px-9 flex flex-col items-start max-w-xl mx-auto">
      <h1 className="font-bold text-4xl mb-2 text-purple-800">Welcome to POPX</h1>
      <p className="mb-6 text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vitae, soluta!
      </p>
      <section className="flex flex-col gap-3 w-full">
        <NavLink to="/register" className="w-full">
          <Button classes="bg-purple-500 w-full py-3 text-white font-semibold rounded" aria-label="Create Account">
            Create Account
          </Button>
        </NavLink>
        <NavLink to="/login" className="w-full">
          <Button classes="bg-gray-500 w-full py-3 text-white font-semibold rounded" aria-label="Already Registered? Login">
            Already Registered? Login
          </Button>
        </NavLink>
      </section>
    </main>
  )
}

export default App