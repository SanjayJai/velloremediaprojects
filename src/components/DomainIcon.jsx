import {
  BarChart3,
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Coffee,
  Globe,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';

const STYLE_MAP = {
  'AI & Machine Learning': 'bg-blue-100 text-blue-800',
  'Robotics & IoT': 'bg-sky-100 text-sky-800',
  'Java & Spring Boot': 'bg-indigo-100 text-indigo-800',
  'Web Development': 'bg-slate-100 text-blue-900',
  'Mobile Apps': 'bg-cyan-100 text-cyan-900',
  'Data Science & Analytics': 'bg-blue-50 text-blue-900',
  'Cybersecurity & Blockchain': 'bg-slate-200 text-slate-900',
  'Cloud Computing & DevOps': 'bg-sky-50 text-blue-800',
  'PHP & Laravel': 'bg-indigo-50 text-indigo-900',
};

const DomainIcon = ({ category, className = 'size-5' }) => {
  const pillStyle = STYLE_MAP[category] ?? 'bg-blue-50 text-blue-800';

  return (
    <span className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl ${pillStyle}`}>
      {category === 'AI & Machine Learning' && <BrainCircuit className={className} />}
      {category === 'Robotics & IoT' && <Bot className={className} />}
      {category === 'Java & Spring Boot' && <Coffee className={className} />}
      {category === 'Web Development' && <Globe className={className} />}
      {category === 'Mobile Apps' && <Smartphone className={className} />}
      {category === 'Data Science & Analytics' && <BarChart3 className={className} />}
      {category === 'Cybersecurity & Blockchain' && <ShieldAlert className={className} />}
      {category === 'Cloud Computing & DevOps' && <Cloud className={className} />}
      {category === 'PHP & Laravel' && <Code2 className={className} />}
    </span>
  );
};

export default DomainIcon;
