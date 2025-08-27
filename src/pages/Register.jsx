import React, { useRef } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'
import { useNavigate } from 'react-router-dom'

function Register() {
  const emailRef = useRef()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(`/account/${emailRef.current.value}`)
  }

  return (
    <div className="p-8 w-full max-w-xl mx-auto bg-white rounded shadow">
      <h1 className="font-semibold text-4xl text-purple-800 mb-2">Create your POPX Account</h1>
      <form className="flex flex-col gap-4 pt-5" onSubmit={handleSubmit}>
        <Input label="Full Name" placeholder="Full Name" type="text" classes="py-2 px-3" />
        <Input label="Phone Number" placeholder="Phone Number" type="text" classes="py-2 px-3" />
        <Input ref={emailRef} label="Email Address" placeholder="Email Address" type="email" classes="py-2 px-3" />
        <Input label="Password" placeholder="Password" type="password" classes="py-2 px-3" />

        <fieldset className="mt-2 mb-4">
          <legend className="text-gray-800 mb-2">Are you an AI Agent?</legend>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input required type="radio" name="agent" value="yes" />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input required type="radio" name="agent" value="no" />
              No
            </label>
          </div>
        </fieldset>
        <Button classes="bg-purple-500 w-full py-3 text-white font-semibold rounded" aria-label="Submit Registration">
          Submit
        </Button>
      </form>
    </div>
  )
}

export default Register