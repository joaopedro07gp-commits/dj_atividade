import React from 'react';
import Layout from '../components/Layout';
import { Calendar as CalendarIcon, Music, MapPin, Clock } from 'lucide-react';
import { useEvents } from '../hooks/useEvents';

const Schedule = () => {
  const { events } = useEvents();

  return (
    <Layout>
      <div className="space-y-stack-lg">
        <header className="flex items-center justify-between">
          <h3 className="font-montserrat font-bold text-lg text-primary uppercase tracking-tight">Agenda de Eventos</h3>
          <div className="bg-surface-container px-3 py-1 rounded-full text-[10px] font-bold text-secondary border border-secondary/20">
            {events.length} EVENTOS
          </div>
        </header>

        <div className="space-y-6">
          {events.length === 0 ? (
            <div className="text-center py-20 opacity-40">
              <CalendarIcon className="w-12 h-12 mx-auto mb-4" />
              <p className="text-sm font-bold uppercase tracking-widest">Nenhum evento agendado</p>
            </div>
          ) : (
            events.map((event, i) => (
              <div key={event.id} className="relative pl-6 border-l-2 border-white/5 space-y-4">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface border-2 border-primary shadow-[0_0_8px_rgba(208,188,255,0.5)]" />
                
                <div className="glass-panel p-4 rounded-xl space-y-3 hover:border-primary/30 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.1em]">{event.date}</span>
                      <h4 className="text-lg font-bold text-on-surface mt-1">{event.title}</h4>
                    </div>
                    <div className="px-2 py-1 rounded bg-surface-container-highest text-[10px] font-bold text-on-surface-variant uppercase">
                      {event.type}
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center text-xs text-on-surface-variant">
                      <MapPin className="w-3.5 h-3.5 mr-2 text-primary" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-xs text-on-surface-variant">
                      <Clock className="w-3.5 h-3.5 mr-2 text-primary" />
                      Status: <span className={`ml-1 font-bold ${event.status === 'Confirmado' ? 'text-green-400' : 'text-yellow-400'}`}>
                        {event.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Schedule;
