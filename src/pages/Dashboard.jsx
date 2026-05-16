import Layout from '../components/Layout';
import { Calendar, Users, Music, MapPin, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEvents } from '../hooks/useEvents';
import { useTeam } from '../hooks/useTeam';

const Dashboard = () => {
  const navigate = useNavigate();
  const { events, loading: eventsLoading } = useEvents();
  const { team, loading: teamLoading } = useTeam();
  const userRole = localStorage.getItem('userRole');
  
  const stats = [
    { label: 'Eventos/Mês', value: events.length.toString(), icon: Calendar, color: 'text-primary', path: '/schedule' },
    { 
      label: 'Total Equipe', 
      value: team.length.toString(), 
      icon: Users, 
      color: 'text-secondary', 
      path: userRole === 'admin' ? '/team' : null 
    },
  ];



  return (
    <Layout>
      <div className="space-y-stack-lg">
        {/* Quick Stats */}
        <section className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              onClick={() => stat.path && navigate(stat.path)}
              className="glass-panel p-4 rounded-xl space-y-2 cursor-pointer hover:bg-white/5 transition-colors"
            >
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
              <div>
                <p className="text-3xl font-bold text-on-surface">{stat.value}</p>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</p>
              </div>
            </div>
          ))}
        </section>


        {/* Upcoming Events */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-montserrat font-bold text-lg text-primary uppercase tracking-tight">Próximos Eventos</h3>
            <button className="text-xs font-bold text-secondary uppercase hover:underline">Ver Todos</button>
          </div>
          
          <div className="space-y-3">
            {events.map((event) => (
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
        </section>

        {/* Floating Action Hint */}
        <div className="text-center pt-4">
          <p className="text-xs text-on-surface-variant italic">Toque em um evento para ver a logística técnica</p>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
