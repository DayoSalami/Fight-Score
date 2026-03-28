import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

type RuleSet = 'Boxing' | 'MMA';
type Corner = 'Red' | 'Blue';

type RoundScore = {
  round: number;
  red: number;
  blue: number;
};

type FanCard = {
  id: string;
  name: string;
  totalRed: number;
  totalBlue: number;
  updatedAt: string;
};

const createInitialRounds = (count = 12): RoundScore[] =>
  Array.from({ length: count }, (_, index) => ({
    round: index + 1,
    red: 10,
    blue: 9
  }));

const demoFans: FanCard[] = [
  { id: '1', name: 'Ari', totalRed: 58, totalBlue: 56, updatedAt: 'Live' },
  { id: '2', name: 'Casey', totalRed: 57, totalBlue: 57, updatedAt: 'Live' },
  { id: '3', name: 'Jordan', totalRed: 56, totalBlue: 58, updatedAt: 'Live' }
];

const scoreOptions = [10, 9, 8, 7];

export default function App() {
  const [ruleSet, setRuleSet] = useState<RuleSet>('Boxing');
  const [fightTitle, setFightTitle] = useState('Main Event: Fighter A vs Fighter B');
  const [rounds, setRounds] = useState<RoundScore[]>(createInitialRounds());
  const [fanScores, setFanScores] = useState<FanCard[]>(demoFans);

  useEffect(() => {
    const interval = setInterval(() => {
      setFanScores((current) =>
        current.map((fan) => ({
          ...fan,
          totalRed: fan.totalRed + (Math.random() > 0.5 ? 1 : 0),
          totalBlue: fan.totalBlue + (Math.random() > 0.5 ? 1 : 0),
          updatedAt: 'just now'
        }))
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const totals = useMemo(
    () =>
      rounds.reduce(
        (acc, round) => {
          acc.red += round.red;
          acc.blue += round.blue;
          return acc;
        },
        { red: 0, blue: 0 }
      ),
    [rounds]
  );

  const fanAverage = useMemo(() => {
    if (fanScores.length === 0) {
      return { red: 0, blue: 0 };
    }

    const total = fanScores.reduce(
      (acc, fan) => {
        acc.red += fan.totalRed;
        acc.blue += fan.totalBlue;
        return acc;
      },
      { red: 0, blue: 0 }
    );

    return {
      red: Number((total.red / fanScores.length).toFixed(1)),
      blue: Number((total.blue / fanScores.length).toFixed(1))
    };
  }, [fanScores]);

  const setRoundValue = (roundNumber: number, corner: Corner, value: number) => {
    setRounds((current) =>
      current.map((round) =>
        round.round === roundNumber
          ? {
              ...round,
              red: corner === 'Red' ? value : round.red,
              blue: corner === 'Blue' ? value : round.blue
            }
          : round
      )
    );
  };

  const submitFanCard = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setFanScores((current) => [
      {
        id: String(Date.now()),
        name: 'You',
        totalRed: totals.red,
        totalBlue: totals.blue,
        updatedAt: now
      },
      ...current.slice(0, 9)
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Fight Score Live</Text>
        <Text style={styles.subheading}>
          Live fan scoring for boxing and MMA events on iOS + Android.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Fight title</Text>
          <TextInput
            style={styles.input}
            value={fightTitle}
            onChangeText={setFightTitle}
            placeholder="Set fight title"
            placeholderTextColor="#7c8aa0"
          />

          <Text style={styles.label}>Ruleset</Text>
          <View style={styles.pillsRow}>
            {(['Boxing', 'MMA'] as RuleSet[]).map((option) => (
              <Pressable
                key={option}
                style={[styles.pill, option === ruleSet && styles.pillActive]}
                onPress={() => setRuleSet(option)}
              >
                <Text style={[styles.pillText, option === ruleSet && styles.pillTextActive]}>{option}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>{fightTitle}</Text>
          <Text style={styles.subtle}>Current fan average: Red {fanAverage.red} - Blue {fanAverage.blue}</Text>
          <Text style={styles.subtle}>Scoring mode: {ruleSet}</Text>

          {rounds.slice(0, ruleSet === 'Boxing' ? 12 : 5).map((round) => (
            <View key={round.round} style={styles.roundRow}>
              <Text style={styles.roundTitle}>Round {round.round}</Text>
              <View style={styles.scoreGroup}>
                <Text style={styles.cornerRed}>Red</Text>
                <View style={styles.choiceRow}>
                  {scoreOptions.map((score) => (
                    <Pressable
                      key={`r-${round.round}-${score}`}
                      style={[styles.choice, round.red === score && styles.choiceActive]}
                      onPress={() => setRoundValue(round.round, 'Red', score)}
                    >
                      <Text style={styles.choiceLabel}>{score}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View style={styles.scoreGroup}>
                <Text style={styles.cornerBlue}>Blue</Text>
                <View style={styles.choiceRow}>
                  {scoreOptions.map((score) => (
                    <Pressable
                      key={`b-${round.round}-${score}`}
                      style={[styles.choice, round.blue === score && styles.choiceActive]}
                      onPress={() => setRoundValue(round.round, 'Blue', score)}
                    >
                      <Text style={styles.choiceLabel}>{score}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Your card: Red {totals.red}</Text>
            <Text style={styles.totalText}>Blue {totals.blue}</Text>
          </View>

          <Pressable style={styles.submitButton} onPress={submitFanCard}>
            <Text style={styles.submitText}>Submit Live Score</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Live Fan Feed</Text>
          {fanScores.map((fan) => (
            <View key={fan.id} style={styles.feedRow}>
              <Text style={styles.feedName}>{fan.name}</Text>
              <Text style={styles.feedScore}>
                {fan.totalRed} - {fan.totalBlue}
              </Text>
              <Text style={styles.feedTime}>{fan.updatedAt}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#050914'
  },
  container: {
    padding: 16,
    paddingBottom: 48,
    gap: 16
  },
  heading: {
    color: '#f6f8fb',
    fontSize: 30,
    fontWeight: '700'
  },
  subheading: {
    color: '#9fb2d1',
    fontSize: 15
  },
  card: {
    backgroundColor: '#101b31',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#1f2f4e'
  },
  label: {
    color: '#a8bade',
    fontSize: 13,
    fontWeight: '600'
  },
  input: {
    backgroundColor: '#0d1527',
    borderRadius: 12,
    color: '#f6f8fb',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#1f2f4e'
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 10
  },
  pill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#0d1527'
  },
  pillActive: {
    backgroundColor: '#ff4654'
  },
  pillText: {
    color: '#9fb2d1',
    fontWeight: '600'
  },
  pillTextActive: {
    color: '#fff'
  },
  title: {
    color: '#f8f9fc',
    fontSize: 18,
    fontWeight: '700'
  },
  subtle: {
    color: '#97add0',
    fontSize: 13
  },
  roundRow: {
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#1f2f4e',
    paddingTop: 10
  },
  roundTitle: {
    color: '#d9e4f8',
    fontWeight: '700'
  },
  scoreGroup: {
    gap: 5
  },
  cornerRed: {
    color: '#ff767f',
    fontWeight: '700'
  },
  cornerBlue: {
    color: '#7fc7ff',
    fontWeight: '700'
  },
  choiceRow: {
    flexDirection: 'row',
    gap: 8
  },
  choice: {
    backgroundColor: '#0d1527',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#243659'
  },
  choiceActive: {
    borderColor: '#ff4654'
  },
  choiceLabel: {
    color: '#f0f4fc',
    fontWeight: '700'
  },
  totalRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  totalText: {
    color: '#e4edfd',
    fontSize: 16,
    fontWeight: '700'
  },
  submitButton: {
    marginTop: 8,
    backgroundColor: '#ff4654',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center'
  },
  submitText: {
    color: '#fff',
    fontWeight: '700'
  },
  feedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#1f2f4e',
    paddingTop: 10
  },
  feedName: {
    color: '#d6e3fa',
    width: 80
  },
  feedScore: {
    color: '#eff5ff',
    fontWeight: '700'
  },
  feedTime: {
    color: '#8fa9cf',
    fontSize: 12
  }
});
