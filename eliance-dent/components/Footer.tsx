export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-black/60 md:flex-row md:items-center md:justify-between md:px-8">
        <div>© {new Date().getFullYear()} Eliance Dent</div>
        <div className="flex flex-wrap gap-4">
          <a className="hover:text-black" href="#">Politica de confidentialitate</a>
          <a className="hover:text-black" href="#">Cookie</a>
          <a className="hover:text-black" href="#">Termeni</a>
        </div>
      </div>
    </footer>
  );
}
