import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useState, useEffect } from "react";
import { getLeaderboard, ScoreEntry } from "../utils/storage";

interface LeaderboardScreenProps {
  onPlayAgain: () => void;
  onGoHome: () => void;
  lastScore?: number;
}

const LeaderboardScreen = ({ onPlayAgain, onGoHome, lastScore }: LeaderboardScreenProps) => {
  const [scores, setScores] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    loadScores();
  }, []);

  const loadScores = async () => {
    const leaderboard = await getLeaderboard();
    setScores(leaderboard);
  };

  const getMedalEmoji = (index: number): string => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}.`;
  };

  const getMedalColor = (index: number): string => {
    if (index === 0) return '#FFD700';
    if (index === 1) return '#C0C0C0';
    if (index === 2) return '#CD7F32';
    return '#AAAACC';
  };

  const renderScoreItem = ({ item, index }: { item: ScoreEntry; index: number }) => (
    <View style={[
      design.scoreRow,
      index < 3 && design.topThreeRow,
      item.score === lastScore && design.currentScoreRow,
    ]}>
      <Text style={[design.rankText, { color: getMedalColor(index) }]}>
        {getMedalEmoji(index)}
      </Text>
      <View style={design.scoreMiddle}>
        <Text style={[design.playerName, index < 3 && design.topThreeName]}>
          {item.name}
        </Text>
        <Text style={design.dateText}>{item.date}</Text>
      </View>
      <Text style={[design.scoreValue, index < 3 && design.topThreeScore]}>
        {item.score}
      </Text>
    </View>
  );

  return (
    <View style={design.container}>
      <Text style={design.title}>🏆 LİDERLİK TABLOSU</Text>

      {lastScore !== undefined && (
        <View style={design.lastScoreContainer}>
          <Text style={design.lastScoreLabel}>Son Skorunuz</Text>
          <Text style={design.lastScoreValue}>{lastScore}</Text>
        </View>
      )}

      {scores.length === 0 ? (
        <View style={design.emptyContainer}>
          <Text style={design.emptyText}>Henüz skor kaydı yok!</Text>
          <Text style={design.emptySubText}>İlk skoru sen kaydet 🎯</Text>
        </View>
      ) : (
        <FlatList
          data={scores}
          renderItem={renderScoreItem}
          keyExtractor={(_, index) => index.toString()}
          style={design.list}
          contentContainerStyle={design.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <View style={design.buttonContainer}>
        {lastScore !== undefined && (
          <TouchableOpacity style={design.playAgainButton} onPress={onPlayAgain}>
            <Text style={design.playAgainText}>🎮 TEKRAR OYNA</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={design.homeButton} onPress={onGoHome}>
          <Text style={design.homeButtonText}>🏠 ANA MENÜ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const design = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a1a',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 15,
    letterSpacing: 2,
  },
  lastScoreContainer: {
    backgroundColor: '#1a1a3a',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#3357FF',
  },
  lastScoreLabel: {
    color: '#87CEEB',
    fontSize: 14,
  },
  lastScoreValue: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#AAAACC',
    fontSize: 18,
  },
  emptySubText: {
    color: '#666',
    fontSize: 14,
    marginTop: 8,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111122',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#222244',
  },
  topThreeRow: {
    borderColor: '#333366',
    backgroundColor: '#151530',
  },
  currentScoreRow: {
    borderColor: '#3357FF',
    backgroundColor: '#1a1a3a',
  },
  rankText: {
    fontSize: 22,
    fontWeight: 'bold',
    width: 40,
    textAlign: 'center',
  },
  scoreMiddle: {
    flex: 1,
    marginLeft: 10,
  },
  playerName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  topThreeName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  dateText: {
    color: '#666688',
    fontSize: 11,
    marginTop: 2,
  },
  scoreValue: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    minWidth: 50,
    textAlign: 'right',
  },
  topThreeScore: {
    fontSize: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 20,
  },
  playAgainButton: {
    flex: 1,
    backgroundColor: '#3357FF',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  playAgainText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  homeButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#555',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeButtonText: {
    color: '#AAAACC',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LeaderboardScreen;
