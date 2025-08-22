export default function Header() {
  return (
    <header className="p-6 bg-gray-900 text-white flex justify-between items-center">
      <h1 className="text-2xl font-bold">Dhruv Kumbhar</h1>
      <nav>
        <a href="#about" className="px-3">About</a>
        <a href="#projects" className="px-3">Projects</a>
        <a href="#contact" className="px-3">Contact</a>
      </nav>
    </header>
  );
}
