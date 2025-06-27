import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Animated, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { AntDesign } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// Mock questions data
const QUESTIONS = [
  { id: 1, question: 'What is the capital of France?', options: ['Berlin', 'Madrid', 'Paris', 'Rome'], correctIndex: 2 },
  { id: 2, question: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], correctIndex: 1 },
  { id: 3, question: 'Who wrote "Hamlet"?', options: ['Charles Dickens', 'William Shakespeare', 'Mark Twain', 'Leo Tolstoy'], correctIndex: 1 },
  { id: 4, question: 'What is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correctIndex: 3 },
  // Add more questions up to at least 10...
  { id: 5, question: 'What is the boiling point of water?', options: ['90°C', '100°C', '110°C', '120°C'], correctIndex: 1 },
  { id: 6, question: 'Which element has the chemical symbol O?', options: ['Gold', 'Oxygen', 'Iron', 'Silver'], correctIndex: 1 },
  { id: 7, question: 'What is 5 × 6?', options: ['11', '30', '15', '25'], correctIndex: 1 },
  { id: 8, question: 'How many continents are there?', options: ['5', '6', '7', '8'], correctIndex: 2 },
  { id: 9, question: 'What is the square root of 81?', options: ['7', '8', '9', '10'], correctIndex: 2 },
  { id: 10, question: 'Which language is used for web apps?', options: ['Python', 'JavaScript', 'C#', 'All of the above'], correctIndex: 3 },
];

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <View style={styles.progressBarContainer}>
      <Animated.View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
    </View>
  );
};

type Question = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
};

interface QuizScreenProps {
  onComplete: (score: number, total: number) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ onComplete }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const navigation = useNavigation();

  useEffect(() => {
    const shuffled = QUESTIONS.sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 10));
  }, []);

interface HandleAnswerParams {
    selectedIndex: number;
}

const handleAnswer = (selectedIndex: number): void => {
    const current: Question = questions[currentIndex];
    if (selectedIndex === current.correctIndex) setScore((prev: number) => prev + 1);
    if (currentIndex + 1 < questions.length) {
        setCurrentIndex((prev: number) => prev + 1);
    } else {
        onComplete(
            score + (selectedIndex === current.correctIndex ? 1 : 0),
            questions.length
        );
    }
};

  if (questions.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const current = questions[currentIndex];
  const progress = (currentIndex) / questions.length;

  return (
    <SafeAreaView style={styles.container}>
       <View style={{flexDirection: 'row', alignItems: 'center',justifyContent: 'space-between', marginBottom: 20}}>
         <TouchableOpacity onPress={() => navigation.goBack()} style={{padding: 10}}>
            <AntDesign name="arrowleft" size={24} color="black"/>
         </TouchableOpacity>
         <Text style={{fontSize: 24, fontWeight: 'bold'}}>Knowledge Base</Text>
         <Text style={{fontSize: 24, fontWeight: 'bold', paddingHorizontal: 10}}/>
        </View>

      <ProgressBar progress={progress} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <Text style={styles.progressText}>Question {currentIndex + 1} / {questions.length}</Text>
      <Text style={styles.question}>{current.question}</Text>
      <View style={styles.optionsContainer}>
        {current.options.map((opt, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.optionButton}
            onPress={() => handleAnswer(idx)}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
      </ScrollView>
      <Text className='text-center text-gray-500'>Powered by WealthWise V1.0.0</Text>
    </SafeAreaView>
  );
};

interface ResultScreenProps {
  score: number;
  total: number;
  onRetry: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score, total, onRetry }) => {
  const percentage = Math.round((score / total) * 100);
  const isSuccess = percentage >= 50;
  const stars = Math.floor((percentage / 100) * 3);
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    if (isSuccess && animationRef.current) {
      animationRef.current.play();
    }
  }, [isSuccess]);

  const starImages = Array.from({ length: 3 }, (_, i) => (
    <Image
      key={i}
      source={
        i < stars
          ? require('../assets/bigStar.png')
          : require('../assets/bigGrayStar.png')
      }
      style={{ width: 50, height: 50, marginHorizontal: 4, marginBottom: 10 }}
    />
  ));

  return (
    <SafeAreaView style={styles.resultContainer}>
        <Text style={{fontSize: 18, fontWeight: 'bold', color: '#555'}}>Your Result</Text>
        <Image source={require('../assets/suc.png')} style={{width: '70%', height: '40%', resizeMode: 'contain'}}/>
    
        {/* Lottie Animation for Success */}
      {isSuccess && (
        <LottieView
          ref={animationRef}
          source={require('../assets/animations/lotty.json')}
          loop={false}
          autoPlay={false}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        />
      )}

      <View style={{justifyContent: 'center', alignItems: 'center', flex: 1, top: -70}}>
        <View style={styles.starsContainer}>{starImages}</View>
        <Text style={styles.resultTitle}>Congratulations</Text>

        <View className='flex-row items-center justify-between w-full px-12 p-4'>
            <Text style={styles.resultScore}>
            {isSuccess ? '✅' : '❌'} {percentage}%
        </Text>
        <View style={styles.resultStars}>
            <Image source={require('../assets/bigStar.png')} style={styles.icon}/> 
            <Text style={{fontSize: 20, fontWeight: 'bold', color: '#000', marginTop: 4}}>
                {stars}
            </Text>
        </View>
        </View>

        <Text style={styles.resultMessage}>
            {isSuccess
            ? 'Great job, keep going 🥳'
            : 'No problem, you can try again'}
        </Text>
      </View>

      <View style={styles.resultButtons}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: isSuccess ? '#007bff' : '#ff5a5f' }]}
          onPress={onRetry}
        >
          <Text style={styles.buttonText}>{isSuccess ? 'Continue' : 'Retry'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#e0e0e0' }]}
        >
          <Text style={[styles.buttonText, { color: '#000' }]}>
            {isSuccess ? 'Review' : 'Skip'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};


const KnowledgeBaseScreen = () => {
  const [showResult, setShowResult] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const handleComplete = (score: React.SetStateAction<number>, total: React.SetStateAction<number>) => {
    setFinalScore(score);
    setTotalQuestions(total);
    setShowResult(true);
  };

  const handleRetry = () => {
    setShowResult(false);
  };

  return (
    showResult ? (
      <ResultScreen
        score={finalScore}
        total={totalQuestions}
        onRetry={handleRetry}
      />
    ) : (
      <QuizScreen onComplete={handleComplete} />
    )
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#fff' },
  loadingContainer: { flex:1, justifyContent: 'center', alignItems: 'center' },
  progressBarContainer: { height: 8, backgroundColor: '#E0E0E0', borderRadius: 4, overflow: 'hidden', marginTop: 20, marginBottom: 10 },
  progressBarFill: { height: '100%', backgroundColor: '#FF6C00' },
  progressText: { fontSize: 16, marginBottom: 20, textAlign: 'right' },
  question: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  optionButton: {
    width: '48%',
    backgroundColor: '#f3f3f3',
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  optionText: { fontSize: 15, },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  resultTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  resultScore: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  resultStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5
  },
  
  resultMessage: {
    backgroundColor: '#f1f1f1',
    padding: 10,
    borderRadius: 20,
    marginTop: 10,
    fontSize: 14,
    textAlign: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  resultButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 24,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 8,
    width: '50%',
    alignItems: 'center'
  },
  buttonText: {
    fontSize: 16,
    color: '#fff',
  },
  primaryButton: { backgroundColor: '#FF6C00', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 8, marginRight: 12 },
  primaryButtonText: { color: '#fff', fontSize: 16 },
  secondaryButton: { backgroundColor: '#E0E0E0', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 8 },
  secondaryButtonText: { color: '#333', fontSize: 16 },
   optionsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
   icon:{
    width: 24,
    height: 24,
   }
});

export default KnowledgeBaseScreen;
