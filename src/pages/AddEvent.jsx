import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Save, Music, MapPin, Tag, DollarSign, User } from 'lucide-react';
import { useEvents } from '../hooks/useEvents';
import { useNavigate } from 'react-router-dom';

const AddEvent = () => {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    type: 'Casamento',
    value: '',
    contractor: '',
    status: 'Pendente',
    date: new Date().toLocaleDateString('pt-BR')
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await addEvent(formData);
    if (success) {
      navigate('/dashboard');
    }
  };


  return (
    <Layout>
      <div className="space-y-stack-lg">
        <header className="space-y-1">
          <h3 className="font-montserrat font-bold text-lg text-primary uppercase tracking-tight">Adicionar Novo Evento</h3>
          <p className="text-xs text-on-surface-variant">Preencha os detalhes para agendar no sistema.</p>
        </header>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Event Name */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-on-surface-variant block ml-1">NOME DO EVENTO</label>
            <div className="relative flex items-center glass-panel rounded-lg px-4 py-3 neon-border-focus">
              <Music className="w-5 h-5 text-outline mr-3" />
              <input 
                className="bg-transparent border-none p-0 w-full text-base text-on-surface focus:ring-0 placeholder:text-outline-variant"
                placeholder="Ex: Casamento Ana & Pedro"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-on-surface-variant block ml-1">LOCAL</label>
            <div className="relative flex items-center glass-panel rounded-lg px-4 py-3 neon-border-focus">
              <MapPin className="w-5 h-5 text-outline mr-3" />
              <input 
                className="bg-transparent border-none p-0 w-full text-base text-on-surface focus:ring-0 placeholder:text-outline-variant"
                placeholder="Ex: Espaço Gardens"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Type Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-on-surface-variant block ml-1">TIPO DE EVENTO</label>
            <div className="relative flex items-center glass-panel rounded-lg px-4 py-3 neon-border-focus">
              <Tag className="w-5 h-5 text-outline mr-3" />
              <select 
                className="bg-transparent border-none p-0 w-full text-base text-on-surface focus:ring-0 appearance-none"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option className="bg-surface">Casamento</option>
                <option className="bg-surface">Club / Balada</option>
                <option className="bg-surface">Corporativo</option>
                <option className="bg-surface">Outro</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Value */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block ml-1">VALOR</label>
              <div className="relative flex items-center glass-panel rounded-lg px-4 py-3 neon-border-focus">
                <DollarSign className="w-5 h-5 text-outline mr-3" />
                <input 
                  className="bg-transparent border-none p-0 w-full text-base text-on-surface focus:ring-0 placeholder:text-outline-variant"
                  placeholder="0,00"
                  value={formData.value}
                  onChange={(e) => setFormData({...formData, value: e.target.value})}
                />
              </div>
            </div>

            {/* Contractor */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block ml-1">CONTRATANTE</label>
              <div className="relative flex items-center glass-panel rounded-lg px-4 py-3 neon-border-focus">
                <User className="w-5 h-5 text-outline mr-3" />
                <input 
                  className="bg-transparent border-none p-0 w-full text-base text-on-surface focus:ring-0 placeholder:text-outline-variant"
                  placeholder="Nome"
                  value={formData.contractor}
                  onChange={(e) => setFormData({...formData, contractor: e.target.value})}
                />
              </div>
            </div>
          </div>

          <button className="btn-primary w-full mt-6" type="submit">
            <span>SALVAR EVENTO</span>
            <Save className="w-5 h-5" />
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AddEvent;
