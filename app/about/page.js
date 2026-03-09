import React from 'react'

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-6 text-slate-900">About Us</h1>
      <p className="text-lg text-gray-600">
        Welcome to My App. This is the about page where you can learn more about our application and services.
      </p>
    </div>
  )
}
export const metadata = {
  title: "About - My App",
  description: "create next app",
};