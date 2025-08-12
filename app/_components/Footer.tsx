export default function Footer() {
  return (
    <footer id="contact" className="bg-indigo-600 text-white py-6 mt-12">
      <div className="container mx-auto text-center space-y-4">
        <p>Follow us on social media</p>
        <div className="flex justify-center gap-6">
          <a href="https://www.instagram.com/aashim198" className="hover:text-gray-300">Facebook</a>
          <a href="https://www.instagram.com/aashim198" className="hover:text-gray-300">Instagram</a>
          <a href="https://www.instagram.com/aashim198" className="hover:text-gray-300">Twitter</a>
        </div>
        <p>&copy; {new Date().getFullYear()} ScribblesDemo. All rights reserved.</p>
      </div>
    </footer>
  )
}
