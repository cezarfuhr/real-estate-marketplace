/**
 * Calculadora de financiamento imobiliário
 */

export interface MortgageCalculation {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  amortizationSchedule: AmortizationEntry[];
}

export interface AmortizationEntry {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

/**
 * Calcular financiamento usando tabela Price
 * @param principal - Valor financiado
 * @param annualRate - Taxa de juros anual (ex: 10 para 10%)
 * @param years - Prazo em anos
 * @param downPayment - Valor de entrada (opcional)
 */
export const calculateMortgage = (
  principal: number,
  annualRate: number,
  years: number,
  downPayment: number = 0
): MortgageCalculation => {
  const loanAmount = principal - downPayment;
  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;

  // Fórmula da Tabela Price
  const monthlyPayment =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  const totalPayment = monthlyPayment * numberOfPayments;
  const totalInterest = totalPayment - loanAmount;

  // Gerar tabela de amortização
  const amortizationSchedule: AmortizationEntry[] = [];
  let balance = loanAmount;

  for (let month = 1; month <= numberOfPayments; month++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = monthlyPayment - interestPayment;
    balance -= principalPayment;

    amortizationSchedule.push({
      month,
      payment: monthlyPayment,
      principal: principalPayment,
      interest: interestPayment,
      balance: Math.max(0, balance),
    });
  }

  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
    amortizationSchedule,
  };
};

/**
 * Calcular valor máximo de imóvel baseado na renda
 * @param monthlyIncome - Renda mensal
 * @param maxDebtRatio - Percentual máximo de comprometimento (padrão 30%)
 * @param annualRate - Taxa de juros anual
 * @param years - Prazo em anos
 */
export const calculateAffordablePrice = (
  monthlyIncome: number,
  maxDebtRatio: number = 0.3,
  annualRate: number = 10,
  years: number = 30
): number => {
  const maxMonthlyPayment = monthlyIncome * maxDebtRatio;
  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;

  // Inverter a fórmula da Tabela Price para encontrar o principal
  const principal =
    (maxMonthlyPayment * (Math.pow(1 + monthlyRate, numberOfPayments) - 1)) /
    (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments));

  return principal;
};
