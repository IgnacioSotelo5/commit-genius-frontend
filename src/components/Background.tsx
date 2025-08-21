import { useDarkMode } from "../hooks/useDarkMode";

export function Background() {
  const isDark = useDarkMode();

  return (
    <div className="absolute top-0 bottom-0 -z-10 pt-52 w-full">
      {isDark ? (
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(115%_135%_at_50%_20%,#000_40%,#3b82f622_60%,#3b82f655_80%,#3b82f6_100%)]"></div>
      ) : (
        <div className="absolute top-0 z-[-2] h-screen w-screen bg-background bg-[radial-gradient(ellipse_80%_150%_at_50%_-5%,rgba(110,100,250,0.25),rgba(120,150,190,0.2),rgba(255,255,255,0.1))]"></div>
      )}
    </div>
  );
}