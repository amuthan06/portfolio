function Contact() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
      <form className="space-y-4 max-w-md mx-auto">
        <input type="text" placeholder="Name" className="w-full p-3 border rounded" />
        <input type="email" placeholder="Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Message" className="w-full p-3 border rounded"></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Send Message
        </button>
      </form>
      <p className="mt-4 text-center text-gray-600">Email: amuthanathith@gmail.com</p>
    </div>
  );
}

export default Contact;
