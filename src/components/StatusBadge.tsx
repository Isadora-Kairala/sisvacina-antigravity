interface StatusBadgeProps {
  status: string;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const getStatusConfig = () => {
    const s = status.toLowerCase();
    if (s.includes('completo') || s.includes('finalizado') || s.includes('aplicada') || s.includes('entregue')) {
      return {
        bg: 'bg-green-500/20',
        text: 'text-green-600',
        border: 'border-green-500/30',
        dot: 'bg-green-500 shadow-[0_0_5px_rgba(22,163,74,0.8)]'
      };
    }
    if (s.includes('aguardando') || s.includes('pendente') || s.includes('rascunho') || s.includes('solicitado')) {
      return {
        bg: 'bg-amber-500/20',
        text: 'text-amber-600',
        border: 'border-amber-500/30',
        dot: 'bg-amber-500 shadow-[0_0_5px_rgba(217,119,6,0.8)]'
      };
    }
    if (s.includes('cancelado') || s.includes('atrasada') || s.includes('falha')) {
      return {
        bg: 'bg-red-500/20',
        text: 'text-red-600',
        border: 'border-red-500/30',
        dot: 'bg-red-500 shadow-[0_0_5px_rgba(220,38,38,0.8)]'
      };
    }
    // Default / Em andamento / Enviado
    return {
      bg: 'bg-blue-600/20',
      text: 'text-blue-600',
      border: 'border-blue-600/30',
      dot: 'bg-blue-500 shadow-[0_0_5px_rgba(37,99,235,0.8)]'
    };
  };

  const config = getStatusConfig();

  return (
    <span className={`px-2.5 py-1 inline-flex items-center text-[11px] uppercase tracking-wider font-bold rounded-full border ${config.bg} ${config.text} ${config.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${config.dot}`}></span>
      {status}
    </span>
  );
};

export default StatusBadge;
