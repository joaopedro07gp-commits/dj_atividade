import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";

export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // MOCK DATA para quando o Firebase ainda não estiver configurado
  const mockEvents = [
    { id: '1', title: 'Wedding: Ana & Pedro', date: '20 Mai, 2024', location: 'Espaço Gardens', status: 'Confirmado', type: 'Wedding' },
    { id: '2', title: 'Club Night: Neon Party', date: '24 Mai, 2024', location: 'Sky Club', status: 'Pendente', type: 'Club' },
  ];

  useEffect(() => {
    // Tenta conectar ao Firebase se houver Project ID
    if (!import.meta.env.VITE_FIREBASE_PROJECT_ID || import.meta.env.VITE_FIREBASE_PROJECT_ID === 'SEU_PROJECT_ID') {
      setEvents(mockEvents);
      setLoading(false);
      return;
    }

    const q = query(collection(db, "events"), orderBy("date", "asc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const eventsData = [];
      querySnapshot.forEach((doc) => {
        eventsData.push({ id: doc.id, ...doc.data() });
      });
      setEvents(eventsData);
      setLoading(false);
    }, (error) => {
      console.error("Erro ao buscar eventos:", error);
      setEvents(mockEvents); // Fallback para mock em caso de erro
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addEvent = async (eventData) => {
    try {
      if (!import.meta.env.VITE_FIREBASE_PROJECT_ID || import.meta.env.VITE_FIREBASE_PROJECT_ID === 'SEU_PROJECT_ID') {
        alert("Firebase não configurado nos envs. Verifique o arquivo .env");
        return false;
      }
      
      console.log("Tentando adicionar evento:", eventData);
      const docRef = await addDoc(collection(db, "events"), {
        ...eventData,
        createdAt: new Date().toISOString()
      });
      console.log("Evento adicionado com ID:", docRef.id);
      return true;
    } catch (e) {
      console.error("Erro detalhado ao adicionar evento:", e);
      alert("Erro ao salvar no Firebase: " + e.message);
      return false;
    }
  };

  return { events, loading, addEvent };
};
