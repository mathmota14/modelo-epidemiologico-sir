import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RotateCcw, Info } from 'lucide-react';

const SIRModelSimulator = () => {
  const [params, setParams] = useState({
    N: 1000,
    I0: 10,
    R0: 0,
    beta: 0.5,
    gamma: 0.1,
    days: 160
  });

  const [data, setData] = useState([]);
  const [showInfo, setShowInfo] = useState(false);

  const runSIRModel = () => {
    const { N, I0, R0, beta, gamma, days } = params;
    const S0 = N - I0 - R0;
    
    let S = S0;
    let I = I0;
    let R = R0;
    
    const results = [];
    const dt = 0.1;
    const steps = days / dt;

    for (let step = 0; step <= steps; step++) {
      const t = step * dt;
      
      if (step % (1/dt) === 0) {
        results.push({
          dia: Math.round(t),
          S: Math.round(S),
          I: Math.round(I),
          R: Math.round(R),
          percentS: ((S/N) * 100).toFixed(1),
          percentI: ((I/N) * 100).toFixed(1),
          percentR: ((R/N) * 100).toFixed(1)
        });
      }

      const dS = -beta * S * I / N;
      const dI = beta * S * I / N - gamma * I;
      const dR = gamma * I;

      S += dS * dt;
      I += dI * dt;
      R += dR * dt;

      S = Math.max(0, S);
      I = Math.max(0, I);
      R = Math.max(0, R);
    }

    setData(results);
  };

  useEffect(() => {
    runSIRModel();
  }, [params]);

  const handleParamChange = (param, value) => {
    setParams(prev => ({
      ...prev,
      [param]: parseFloat(value)
    }));
  };

  const resetSimulation = () => {
    setParams({
      N: 1000,
      I0: 10,
      R0: 0,
      beta: 0.5,
      gamma: 0.1,
      days: 160
    });
  };

  const R0_value = (params.beta / params.gamma).toFixed(2);
  const peakInfected = data.length > 0 ? Math.max(...data.map(d => d.I)) : 0;
  const peakDay = data.length > 0 ? data.find(d => d.I === peakInfected)?.dia : 0;

  return (
    <div className="simulator-container">
      <div className="simulator-header">
        <h1 className="simulator-title">
          Simulador de Modelo SIR Epidemiológico
        </h1>
        <p className="simulator-subtitle">
          Modelagem matemática de propagação de doenças infecciosas
        </p>
      </div>

      <div className="main-grid">
        <div className="params-panel">
          <h2 className="params-title">Parâmetros</h2>
          
          <div className="param-controls">
            <div className="param-item">
              <label>
                População Total (N): {params.N}
              </label>
              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={params.N}
                onChange={(e) => handleParamChange('N', e.target.value)}
              />
            </div>

            <div className="param-item">
              <label>
                Infectados Iniciais (I₀): {params.I0}
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={params.I0}
                onChange={(e) => handleParamChange('I0', e.target.value)}
              />
            </div>

            <div className="param-item">
              <label>
                Taxa de Transmissão (β): {params.beta.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="2"
                step="0.05"
                value={params.beta}
                onChange={(e) => handleParamChange('beta', e.target.value)}
              />
            </div>

            <div className="param-item">
              <label>
                Taxa de Recuperação (γ): {params.gamma.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.01"
                max="0.5"
                step="0.01"
                value={params.gamma}
                onChange={(e) => handleParamChange('gamma', e.target.value)}
              />
            </div>

            <div className="param-item">
              <label>
                Dias de Simulação: {params.days}
              </label>
              <input
                type="range"
                min="30"
                max="365"
                step="10"
                value={params.days}
                onChange={(e) => handleParamChange('days', e.target.value)}
              />
            </div>
          </div>

          <button onClick={resetSimulation} className="reset-button">
            <RotateCcw size={18} />
            Resetar Parâmetros
          </button>
        </div>

        <div className="chart-panel">
          <h2 className="chart-title">Dinâmica da Epidemia</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="dia"
                label={{ value: 'Dias', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Número de indivíduos', angle: -90, position: 'insideLeft', dy: 70 }}
              />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="S" 
                stroke="#3b82f6" 
                name="Suscetíveis"
                strokeWidth={2}
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="I" 
                stroke="#ef4444" 
                name="Infectados"
                strokeWidth={2}
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="R" 
                stroke="#10b981" 
                name="Recuperados"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value r0">R₀ = {R0_value}</div>
          <div className="metric-label">Número básico de reprodução</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value peak">{peakInfected}</div>
          <div className="metric-label">Pico de infectados</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value day">Dia {peakDay}</div>
          <div className="metric-label">Dia do pico</div>
        </div>
        
        <div className="metric-card">
          <div className="metric-value recovered">
            {data.length > 0 ? data[data.length - 1].R : 0}
          </div>
          <div className="metric-label">Recuperados</div>
        </div>
      </div>

      <div className="info-panel">
        <button onClick={() => setShowInfo(!showInfo)} className="info-toggle">
          <Info size={20} />
          {showInfo ? 'Ocultar' : 'Mostrar'} informações sobre o Modelo SIR
        </button>
        
        {showInfo && (
          <div className="info-content">
            
            <div className="info-section">
              <h3 className="info-section-title">Parâmetros:</h3>
              <ul className="info-list">
                <li><strong>β (beta)</strong>: Taxa de transmissão da doença</li>
                <li><strong>γ (gamma)</strong>: Taxa de recuperação</li>
                <li><strong>R₀ = β/γ</strong>: Número básico de reprodução (média de pessoas infectadas por um indivíduo)</li>
              </ul>
            </div>
            
            <div className="info-section">
              <h3 className="info-section-title">Interpretação do R₀:</h3>
              <ul className="info-list">
                <li>R₀ {'>'} 1: A epidemia se espalha</li>
                <li>R₀ = 1: A epidemia se mantém estável</li>
                <li>R₀ {'<'} 1: A epidemia diminui</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SIRModelSimulator;