export default function contact() {
  return (
    <section id="contact" className="py-20 px-6 text-center">
      <h3 className="text-3xl font-bold mb-6">Contact Me 💌</h3>
      <p className="text-gray-600 mb-6">
        Open for collaborations and creative projects.
      </p>
      <p className="text-pink-600 font-medium">vaishnavi@email.com</p>

      <footer className="mt-10 text-sm text-gray-500 border-t pt-6">
        © {new Date().getFullYear()} Vaishnavi. All rights reserved.
      </footer>
    </section>
  );
}