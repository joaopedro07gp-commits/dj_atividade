import React from 'react';
import Layout from '../components/Layout';
import { Clock, Music, Headphones, MessageSquare, ChevronLeft, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EventLogistics = () => {
  const navigate = useNavigate();

  const lineup = [
    { time: '19:00', task: 'Montagem de Som' },
    { time: '21:00', task: 'Recepção dos Convidados (Ambiente)' },
    { time: '23:30', task: 'Entrada dos Noivos / Abertura de Pista' },
    { time: '01:00', task: 'Pico do Evento / Hits Atuais' },
  ];

  return (
    <Layout>
      <div className="space-y-stack-lg pb-10">
        <header className="flex items-center space-x-2">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/5 rounded-full">
            <ChevronLeft className="w-6 h-6 text-on-surface-variant" />
          </button>
          <h3 className="font-montserrat font-bold text-lg text-primary uppercase tracking-tight">Logística Técnica</h3>
        </header>

        {/* Technical Header */}
        <div className="glass-panel p-container-padding rounded-2xl bg-gradient-to-br from-surface-container-high to-surface-container">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-on-surface">Wedding: Ana & Pedro</h2>
              <p className="text-xs font-bold text-secondary uppercase tracking-widest">ID: #EVENT-1482</p>
            </div>
            <div className="px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold">VIP EVENT</div>
          </div>
          <div className="flex space-x-4 border-t border-white/5 pt-4">
            <div className="flex-1">
              <p className="text-[10px] text-on-surface-variant font-bold uppercase">EQUIPAMENTO</p>
              <p className="text-sm font-semibold">Kit Premium + Iluminação LED</p>
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-on-surface-variant font-bold uppercase">RESPONSÁVEL</p>
              <p className="text-sm font-semibold">DJ Lucas Santos</p>
            </div>
          </div>
        </div>

        {/* Lineup Section */}
        <section className="space-y-4">
          <div className="flex items-center space-x-2 text-primary">
            <Clock className="w-5 h-5" />
            <h4 className="font-bold text-sm uppercase tracking-widest">Cronograma (Lineup)</h4>
          </div>
          <div className="space-y-3">
            {lineup.map((item, i) => (
              <div key={i} className="flex space-x-4">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(76,215,246,0.5)]" />
                  <div className="w-[1px] h-full bg-white/10" />
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-xs font-bold text-secondary mb-1">{item.time}</p>
                  <p className="text-sm font-medium text-on-surface">{item.task}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Notes */}
        <section className="space-y-4">
          <div className="flex items-center space-x-2 text-primary">
            <MessageSquare className="w-5 h-5" />
            <h4 className="font-bold text-sm uppercase tracking-widest">Notas Técnicas</h4>
          </div>
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              O local possui restrição de decibéis após as 02h. É necessário alinhar com o cerimonial a entrada de luz durante a valsa. Verificar conectividade do cabo XLR na mesa principal.
            </p>
          </div>
        </section>

        <button className="btn-primary w-full shadow-secondary/10">
          <span>EDITAR LOGÍSTICA</span>
          <Save className="w-5 h-5" />
        </button>
      </div>
    </Layout>
  );
};

export default EventLogistics;
