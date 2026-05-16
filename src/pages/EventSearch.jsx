import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Search as SearchIcon, SlidersHorizontal, Music, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { useEvents } from '../hooks/useEvents';
import { useNavigate } from 'react-router-dom';

const EventSearch = () => {
  const { events, loading } = useEvents();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="space-y-stack-lg">
        <header className="space-y-4">
          <div className="relative flex items-center glass-panel rounded-xl px-4 py-4 neon-border-focus">
            <SearchIcon className="w-6 h-6 text-primary mr-3" />
            <input 
              className="bg-transparent border-none p-0 w-full text-lg text-on-surface focus:ring-0 placeholder:text-outline-variant"
              placeholder="Buscar eventos ou locais..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <SlidersHorizontal className="w-5 h-5 text-on-surface-variant" />
            </button>
          </div>
        </header>

        {/* Results */}
        <section className="space-y-4">
          {loading ? (
            <div className="text-center py-20 opacity-40">
              <p className="text-sm font-bold uppercase tracking-widest animate-pulse">Carregando eventos...</p>
            </div>
          ) : filteredEvents.length > 0 ? (
            <div className="space-y-3">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] ml-1">
                {filteredEvents.length} RESULTADO(S) ENCONTRADO(S)
              </p>
              {filteredEvents.map((event) => (
                <div 
                  key={event.id} 
                  onClick={() => navigate(`/event/${event.id}`)}
                  className="glass-panel p-4 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center">
                      <Music className="w-6 h-6 text-on-surface-variant" />
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface">{event.title}</h4>
                      <div className="flex items-center space-x-2 text-xs text-on-surface-variant">
                        <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {event.date}</span>
                        <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {event.location}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-outline group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 opacity-40">
              <div className="w-20 h-20 rounded-full border-4 border-dashed border-outline-variant mx-auto mb-4 flex items-center justify-center">
                <SearchIcon className="w-8 h-8" />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest">
                {searchTerm ? 'Nenhum evento encontrado' : 'Digite para buscar'}
              </p>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default EventSearch;

