import { addDays, format, isValid, parseISO } from 'date-fns';

/**
 * Calcula as datas do esquema vacinal antirrábico
 * @param dataInicio Data do início do tratamento (D0) em formato string (YYYY-MM-DD) ou Date
 * @returns Objeto com as datas calculadas
 */
export const calcularEsquemaVacinal = (dataInicio: string | Date) => {
  const dataBase = typeof dataInicio === 'string' ? parseISO(dataInicio) : dataInicio;
  
  if (!isValid(dataBase)) {
    return null;
  }

  return {
    d0: format(dataBase, 'dd/MM/yyyy'),
    d3: format(addDays(dataBase, 3), 'dd/MM/yyyy'),
    d7: format(addDays(dataBase, 7), 'dd/MM/yyyy'),
    d14: format(addDays(dataBase, 14), 'dd/MM/yyyy'),
    d28: format(addDays(dataBase, 28), 'dd/MM/yyyy'), // Optional depending on schema
  };
};

export const verificarRegra90Dias = (dataUltimoAtendimento: string | Date, dataNovoAtendimento: string | Date) => {
  const d1 = typeof dataUltimoAtendimento === 'string' ? parseISO(dataUltimoAtendimento) : dataUltimoAtendimento;
  const d2 = typeof dataNovoAtendimento === 'string' ? parseISO(dataNovoAtendimento) : dataNovoAtendimento;
  
  if (!isValid(d1) || !isValid(d2)) return false;
  
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  
  return diffDays <= 90;
};
