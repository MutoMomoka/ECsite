export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container mx-auto px-4 py-4 text-xs text-slate-500 text-center">
        &copy; {new Date().getFullYear()} YangLab-Shop. All rights reserved.
      </div>
    </footer>
  )
}
