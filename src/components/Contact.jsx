export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-blue-700">Get In Touch</h2>
        <p className="mt-4 text-gray-700">Want to work together or say hi? Reach me at:</p>
        <div className="mt-4 space-y-2">
          <p>Email: <a className="text-blue-700 hover:underline" href="mailto:you@example.com">you@example.com</a></p>
          <p>LinkedIn: <a className="text-blue-700 hover:underline" href="https://linkedin.com/in/yourusername" target="_blank">linkedin.com/in/yourusername</a></p>
          <p>GitHub: <a className="text-blue-700 hover:underline" href="https://github.com/yourusername" target="_blank">github.com/yourusername</a></p>
        </div>
      </div>
    </section>
  )
}
