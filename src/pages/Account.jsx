import React from 'react'
import { RxAvatar } from "react-icons/rx"
import { useParams } from 'react-router-dom'

function Account() {
  const params = useParams()
  const username = params.email ? params.email.split('@')[0] : ''

  return (
    <div className="w-full max-w-xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="font-bold text-2xl text-purple-800 mb-4">Account Settings</h1>
      <div className="flex items-center gap-4 mb-6">
        <RxAvatar className="text-5xl text-gray-500" aria-label="User Avatar" />
        <div className="flex flex-col">
          <span className="text-lg font-semibold text-gray-800">{params.email}</span>
          <span className="text-md text-gray-600">{username}</span>
        </div>
      </div>
      <p className="text-gray-700">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum et, repellendus, corrupti quasi officia veritatis ea ut nemo aut porro nostrum magni! Eveniet, dolore libero.
      </p>
    </div>
  )
}

export default Account