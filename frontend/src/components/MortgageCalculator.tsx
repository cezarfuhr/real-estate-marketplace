'use client';

import { useState } from 'react';
import { calculateMortgage } from '@/utils/mortgage';
import { formatCurrency } from '@/utils/formatters';

interface MortgageCalculatorProps {
  propertyPrice: number;
}

export default function MortgageCalculator({ propertyPrice }: MortgageCalculatorProps) {
  const [downPayment, setDownPayment] = useState(propertyPrice * 0.2); // 20% padrão
  const [interestRate, setInterestRate] = useState(10); // 10% ao ano
  const [years, setYears] = useState(30);

  const calculation = calculateMortgage(
    propertyPrice,
    interestRate,
    years,
    downPayment
  );

  const loanAmount = propertyPrice - downPayment;
  const downPaymentPercent = (downPayment / propertyPrice) * 100;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Calculadora de Financiamento</h2>

      {/* Inputs */}
      <div className="space-y-6 mb-8">
        {/* Valor do imóvel */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Valor do Imóvel
          </label>
          <div className="text-2xl font-bold text-primary-600">
            {formatCurrency(propertyPrice)}
          </div>
        </div>

        {/* Entrada */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Entrada: {formatCurrency(downPayment)} ({downPaymentPercent.toFixed(0)}%)
          </label>
          <input
            type="range"
            min={propertyPrice * 0.1}
            max={propertyPrice * 0.5}
            step={1000}
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>10%</span>
            <span>50%</span>
          </div>
        </div>

        {/* Taxa de juros */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Taxa de Juros Anual: {interestRate.toFixed(2)}%
          </label>
          <input
            type="range"
            min={6}
            max={15}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>6%</span>
            <span>15%</span>
          </div>
        </div>

        {/* Prazo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prazo: {years} anos
          </label>
          <input
            type="range"
            min={5}
            max={35}
            step={5}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>5 anos</span>
            <span>35 anos</span>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="border-t pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-primary-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Parcela Mensal</div>
            <div className="text-2xl font-bold text-primary-600">
              {formatCurrency(calculation.monthlyPayment)}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Valor Financiado</div>
            <div className="text-xl font-bold text-gray-800">
              {formatCurrency(loanAmount)}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Total a Pagar</div>
            <div className="text-xl font-bold text-gray-800">
              {formatCurrency(calculation.totalPayment + downPayment)}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Total de Juros</div>
            <div className="text-xl font-bold text-gray-800">
              {formatCurrency(calculation.totalInterest)}
            </div>
          </div>
        </div>

        {/* Informações adicionais */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>💡 Dica:</strong> Uma entrada maior reduz o valor das parcelas e
            o total de juros pagos. Tente ajustar os valores para encontrar o melhor
            cenário para você!
          </p>
        </div>
      </div>
    </div>
  );
}
