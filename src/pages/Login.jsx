import React, { useRef } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

function Login() {
  const inputRef = useRef()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const email = inputRef.current.value
    if (email) {
      navigate(`/account/${email}`)
    }
  }

  return (
    <div className="p-8 w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <h1 className="font-semibold text-4xl text-purple-800">Sign In to your POPX account</h1>
        <p className="text-gray-700">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat aut rerum repellat corporis nostrum aspernatur quia voluptatum? Enim earum mollitia libero sit quod.
        </p>
        <Input
          ref={inputRef}
          label="Email Address"
          placeholder="Email Address"
          type="email"
          classes="py-2 px-3"
        />
        <Input
          label="Password"
          placeholder="Password"
          type="password"
          classes="py-2 px-3"
        />
        <Button classes="bg-purple-500 w-full py-3 text-white font-semibold rounded" aria-label="Submit Login">
          Submit
        </Button>
      </form>
    </div>
  )
}

export default Login