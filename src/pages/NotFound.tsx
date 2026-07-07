import { Link } from "react-router-dom";
import { Badge, Button, GradientText } from "../components/UI";
import ThreeCanvas from "../components/ThreeCanvas";

export default function NotFound() {
  return (
    <div className="relative pt-16 min-h-screen flex items-center justify-center">
      {/* Interactive Background */}
      <ThreeCanvas mode="particles" className="opacity-50" />

      <div className="max-w-xl mx-auto px-6 relative z-10 flex flex-col items-center gap-6 text-center">
        <Badge className="bg-red-500/10 border-red-500/20 text-red-400">
          Error 404
        </Badge>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white font-sans">
          Route <br />
          <GradientText from="from-red-400" via="via-purple-400" to="to-indigo-500">
            Unresolved
          </GradientText>
        </h1>
        <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm">
          The technical path or page directory you are trying to access was either relocated, compiled under another layout, or never existed in our repository structure.
        </p>

        <Link to="/" className="mt-2">
          <Button variant="primary">Return to Main Terminal</Button>
        </Link>
      </div>
    </div>
  );
}
