import AsyncStorage from '@react-native-async-storage/async-storage';

const LEADERBOARD_KEY = 'targetsum_leaderboard';

export interface ScoreEntry {
  name: string;
  score: number;
  date: string;
}

// Yeni skor kaydeder
export const saveScore = async (name: string, score: number): Promise<void> => {
  try {
    const existing = await AsyncStorage.getItem(LEADERBOARD_KEY);
    const scores: ScoreEntry[] = existing ? JSON.parse(existing) : [];

    const newEntry: ScoreEntry = {
      name,
      score,
      date: new Date().toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    scores.push(newEntry);
    // Yüksekten düşüğe sırala
    scores.sort((a, b) => b.score - a.score);
    // En fazla 20 skor sakla
    const trimmed = scores.slice(0, 20);

    await AsyncStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Skor kaydedilemedi:', error);
  }
};

// Liderlik tablosu verilerini getirir (sıralı)
export const getLeaderboard = async (): Promise<ScoreEntry[]> => {
  try {
    const data = await AsyncStorage.getItem(LEADERBOARD_KEY);
    if (!data) return [];
    const scores: ScoreEntry[] = JSON.parse(data);
    return scores.sort((a, b) => b.score - a.score);
  } catch (error) {
    console.error('Skorlar okunamadı:', error);
    return [];
  }
};

