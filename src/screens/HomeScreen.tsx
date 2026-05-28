import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { useState } from "react";

interface HomeScreenProps {
  onStartGame: (playerName: string) => void;
  onShowLeaderboard: () => void;
}

const HomeScreen = ({ onStartGame, onShowLeaderboard }: HomeScreenProps) => {
  const [playerName, setPlayerName] = useState('');

  const handleStart = () => {
    const name = playerName.trim();
    if (name.length === 0) return;
    onStartGame(name);
  };

  return (
    <View style={design.container}>
      <View style={design.titleContainer}>
        <Text style={design.title}>TARGET</Text>
        <Text style={design.titleAccent}>SUM</Text>
        <Text style={design.subtitle}>Stratejik Sayı Birleştirme Oyunu</Text>
      </View>

      <View style={design.nameContainer}>
        <Text style={design.nameLabel}>Oyuncu Adı</Text>
        <TextInput
          style={design.nameInput}
          placeholder="İsminizi girin..."
          placeholderTextColor="#555"
          value={playerName}
          onChangeText={setPlayerName}
          maxLength={20}
          autoCapitalize="words"
        />
      </View>

      <View style={design.menuContainer}>
        <TouchableOpacity
          style={[design.playButton, playerName.trim().length === 0 && design.playButtonDisabled]}
          onPress={handleStart}
          disabled={playerName.trim().length === 0}
        >
          <Text style={design.playButtonText}>🎮 OYUNA BAŞLA</Text>
        </TouchableOpacity>

        <TouchableOpacity style={design.leaderboardButton} onPress={onShowLeaderboard}>
          <Text style={design.leaderboardButtonText}>🏆 LİDERLİK TABLOSU</Text>
        </TouchableOpacity>
      </View>

      <View style={design.infoContainer}>
        <Text style={design.infoTitle}>Nasıl Oynanır?</Text>
        <Text style={design.infoText}>• Komşu blokları seçerek hedef sayıya ulaş</Text>
        <Text style={design.infoText}>• En az 2, en fazla 4 blok seç</Text>
        <Text style={design.infoText}>• 3 yanlış hamlede ceza alırsın!</Text>
        <Text style={design.infoText}>• Sütun dolarsa oyun biter</Text>
      </View>
    </View>
  );
};

const design = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a1a',
    padding: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 35,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 8,
  },
  titleAccent: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#FFD700',
    letterSpacing: 12,
    marginTop: -10,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 10,
    letterSpacing: 2,
  },
  nameContainer: {
    width: '80%',
    marginBottom: 25,
  },
  nameLabel: {
    color: '#87CEEB',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  nameInput: {
    backgroundColor: '#111122',
    borderWidth: 2,
    borderColor: '#333366',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: '#FFFFFF',
    fontSize: 18,
  },
  menuContainer: {
    width: '80%',
    gap: 15,
    marginBottom: 30,
  },
  playButton: {
    backgroundColor: '#3357FF',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#3357FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  playButtonDisabled: {
    backgroundColor: '#222244',
    shadowOpacity: 0,
    elevation: 0,
  },
  playButtonText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  leaderboardButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFD700',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    alignItems: 'center',
  },
  leaderboardButtonText: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  infoContainer: {
    backgroundColor: '#111122',
    borderRadius: 12,
    padding: 20,
    width: '85%',
    borderWidth: 1,
    borderColor: '#222244',
  },
  infoTitle: {
    color: '#87CEEB',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  infoText: {
    color: '#AAAACC',
    fontSize: 14,
    marginBottom: 5,
    lineHeight: 20,
  },
});

export default HomeScreen;
