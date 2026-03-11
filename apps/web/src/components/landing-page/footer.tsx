export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-500 px-6">
      <p>
        © {new Date().getFullYear()} JobInsight. Built for job seekers,
        recruiters and humans.
      </p>
    </footer>
  );
}
