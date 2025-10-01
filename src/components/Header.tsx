import logoImg from '../assets/quiz-logo.png';

export default function Header() {
  return (
    <header className="flex flex-col items-center justify-center gap-3 py-6 ">
      <img src={logoImg} alt="Quiz Logo" className="w-21 h-21 object-contain" />
      <h1 className="text-4xl font-bold text-white">React Quiz</h1>
    </header>
  );
}