import React, { useState } from 'react';
import Layout from '../components/Layout';
import { UserPlus, Trash2, User, ChevronLeft } from 'lucide-react';
import { useTeam } from '../hooks/useTeam';
import { useNavigate } from 'react-router-dom';

const TeamManagement = () => {
  const { team, loading, addMember, deleteMember } = useTeam();
  const [newMemberName, setNewMemberName] = useState('');
  const navigate = useNavigate();

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    const success = await addMember(newMemberName);
    if (success) {
      setNewMemberName('');
    }
  };

  return (
    <Layout>
      <div className="space-y-stack-lg">
        <header className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <ChevronLeft className="w-5 h-5 text-on-surface-variant" />
            </button>
            <h3 className="font-montserrat font-bold text-lg text-primary uppercase tracking-tight">Gerenciar Equipe</h3>
          </div>
        </header>

        {/* Add Member Form */}
        <form onSubmit={handleAddMember} className="glass-panel p-4 rounded-xl space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Novo Membro</label>
            <div className="relative flex items-center bg-surface-container-low rounded-lg px-4 py-2 border border-outline-variant/20 focus-within:border-primary/50 transition-colors">
              <User className="w-5 h-5 text-outline mr-3" />
              <input 
                className="bg-transparent border-none p-0 w-full text-sm text-on-surface focus:ring-0 placeholder:text-outline-variant"
                placeholder="Nome do integrante..."
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
              />
              <button 
                type="submit"
                disabled={!newMemberName.trim()}
                className="ml-2 p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 disabled:opacity-50 transition-colors"
              >
                <UserPlus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </form>

        {/* Team List */}
        <section className="space-y-3">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] ml-1">Membros Atuais ({team.length})</p>
          
          {loading ? (
            <div className="text-center py-10 opacity-40 italic">Carregando equipe...</div>
          ) : team.length > 0 ? (
            <div className="space-y-2">
              {team.map((member) => (
                <div key={member.id} className="glass-panel p-4 rounded-xl flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{member.name}</p>
                      <p className="text-[10px] text-on-surface-variant uppercase font-semibold">{member.role}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      if(confirm(`Deseja realmente excluir ${member.name}?`)) {
                        deleteMember(member.id);
                      }
                    }}
                    className="p-2 text-outline-variant hover:text-error hover:bg-error/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 opacity-40 glass-panel rounded-xl italic">
              Nenhum membro cadastrado.
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default TeamManagement;
