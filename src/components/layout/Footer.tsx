export function Footer() {
  return (
    <footer className="relative z-10 text-center px-6 py-12 border-t border-white/[0.06] font-mono text-[12px] text-ash-400 leading-loose">
      <div className="text-ash-200 font-display font-bold text-[14px] mb-1">RoastMyCV</div>
      <div>Made with 🔥 for job seekers who need brutal truth.</div>
      <div className="mt-2 space-x-3">
        <a href="#" className="hover:text-fire transition-colors">Privacy</a>
        <span>·</span>
        <a href="#" className="hover:text-fire transition-colors">Terms</a>
        <span>·</span>
        <a href="#" className="hover:text-fire transition-colors">Contact</a>
      </div>
      <div className="mt-3 text-[10px] text-ash-400">
        Powered by Claude AI · Java Spring Boot Microservices · Razorpay · Resend.com
      </div>
    </footer>
  );
}
