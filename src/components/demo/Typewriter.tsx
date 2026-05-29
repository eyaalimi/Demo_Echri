import { useEffect, useState } from "react";

export function Typewriter({ lines, speed = 22, onDone }: { lines: string[]; speed?: number; onDone?: () => void }) {
  const [shown, setShown] = useState<string[]>([]);
  const [line, setLine] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    if (line >= lines.length) { onDone?.(); return; }
    if (char > lines[line].length) {
      setShown((s) => [...s, lines[line]]);
      const t = setTimeout(() => { setLine(line + 1); setChar(0); }, 180);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setChar(char + 1), speed);
    return () => clearTimeout(t);
  }, [char, line, lines, speed, onDone]);

  const current = line < lines.length ? lines[line].slice(0, char) : "";
  return (
    <div className="font-mono text-sm space-y-1">
      {shown.map((l, i) => <div key={i} className="text-success">{l}</div>)}
      {line < lines.length && <div className="text-success caret">{current}</div>}
    </div>
  );
}
