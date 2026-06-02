import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface GameSession {
  id: number;
  balance: number;
  currentMonth: number;
  passiveIncome: number;
  salary: number;
}

export const GameScreen: React.FC<{ sessionId: number }> = ({ sessionId }) => {
  const [session, setSession] = useState<GameSession | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchSessionData();
  }, [sessionId]);

  const fetchSessionData = async () => {
    try {
      const response = await axios.get<GameSession>(`/api/v1/game/status/${sessionId}`);
      setSession(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Ошибка при загрузке данных сессии:", error);
    }
  };

  const handleNextTurn = async () => {
    try {
      setLoading(true);
      const response = await axios.post<GameSession>(`/api/v1/game/next-turn?sessionId=${sessionId}`);
      setSession(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Ошибка при обработке хода:", error);
    }
  };

  if (loading || !session) return <div>Загрузка игровой сессии...</div>;

  return (
    <div className="p-6 bg-gray-100 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">Месяц: {session.currentMonth}</h2>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-white rounded shadow">
          <p className="text-gray-500">Текущий Баланс</p>
          <p className="text-xl font-bold text-green-600">${session.balance.toFixed(2)}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <p className="text-gray-500">Пассивный Доход</p>
          <p className="text-xl font-bold text-blue-600">${session.passiveIncome.toFixed(2)}</p>
        </div>
      </div>
      <button 
        onClick={handleNextTurn}
        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
      >
        Завершить месяц
      </button>
    </div>
  );
};