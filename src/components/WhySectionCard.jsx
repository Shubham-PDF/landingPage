import { Briefcase, DollarSign, Sparkles, Shield } from "lucide-react";

const icons = {
  beginners: Briefcase,
  freelancers: DollarSign,
  creators: Sparkles,
  anyone: Shield,
};

export default function WhySectionCard({ type, text }) {
  const Icon = icons[type] || Briefcase;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-black/30 rounded-2xl shadow-md hover:scale-105 transition-transform">
      <Icon className="w-10 h-10 text-blue-400 mb-4" />
      <p className="text-center text-white text-lg">{text}</p>
    </div>
  );
}

