export default function Footer() {
  return (
    <footer className="py-12 text-center text-gray-400">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">Kamlakineh Adika</div>
        <div className="flex justify-center gap-4">
          <a href="#" className="text-gray-400">
            GitHub
          </a>
          <a href="#" className="text-gray-400">
            LinkedIn
          </a>
        </div>
        <div className="mt-6 text-sm">
          Designed with care. &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
