import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from "firebase/firestore";

export const useTeam = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!import.meta.env.VITE_FIREBASE_PROJECT_ID || import.meta.env.VITE_FIREBASE_PROJECT_ID === 'SEU_PROJECT_ID') {
      setTeam([
        { id: '1', name: 'DJ Pereira', role: 'Main DJ' },
        { id: '2', name: 'DJ Fun', role: 'Support DJ' }
      ]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, "team"), orderBy("name", "asc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const teamData = [];
      querySnapshot.forEach((doc) => {
        teamData.push({ id: doc.id, ...doc.data() });
      });
      setTeam(teamData);
      setLoading(false);
    }, (error) => {
      console.error("Erro ao buscar equipe:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addMember = async (name, role = 'Equipe') => {
    try {
      await addDoc(collection(db, "team"), {
        name,
        role,
        createdAt: new Date().toISOString()
      });
      return true;
    } catch (e) {
      console.error("Erro ao adicionar membro:", e);
      alert("Erro ao adicionar membro: " + e.message);
      return false;
    }
  };

  const deleteMember = async (memberId) => {
    try {
      await deleteDoc(doc(db, "team", memberId));
      return true;
    } catch (e) {
      console.error("Erro ao excluir membro:", e);
      alert("Erro ao excluir membro: " + e.message);
      return false;
    }
  };

  return { team, loading, addMember, deleteMember };
};
