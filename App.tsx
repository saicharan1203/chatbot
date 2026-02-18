/**
 * 🤖 OFFLINE AI PROGRAMMING TUTOR - Android App
 * React Native + ONNX Runtime for TRUE offline AI
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Animated,
  ActivityIndicator,
  Dimensions,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AIService, Message } from './src/services/AIService';
import { ChatBubble } from './src/components/ChatBubble';
import { Header } from './src/components/Header';
import { QuickActions } from './src/components/QuickActions';

const { width } = Dimensions.get('window');

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const [simpleMode, setSimpleMode] = useState(false);
  const [language, setLanguage] = useState<'both' | 'python' | 'java'>('both');
  const [stats, setStats] = useState({ questions: 0, streak: 0 });

  const scrollViewRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const aiService = useRef(new AIService()).current;

  useEffect(() => {
    initializeApp();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const initializeApp = async () => {
    try {
      // Load saved stats
      const savedStats = await AsyncStorage.getItem('tutor_stats');
      if (savedStats) {
        setStats(JSON.parse(savedStats));
      }

      // Initialize AI model
      await aiService.initialize();
      setIsModelReady(true);

      // Add welcome message
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: "👋 Hello! I'm your **Offline AI Programming Tutor**!\n\n🧠 I run completely on your device - no internet needed!\n\n📚 Ask me about:\n• Python & Java programming\n• Error debugging\n• Code explanations\n• Programming concepts\n\n💡 Try asking: \"What is a for loop?\"",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    } catch (error) {
      console.error('Failed to initialize:', error);
      setIsModelReady(true); // Allow fallback mode
    }
  };

  const sendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputText.trim();
    if (!textToSend || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: textToSend,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      console.log('Sending message to AI:', textToSend);
      const response = await aiService.chat(textToSend, {
        simpleMode,
        language,
      });

      console.log('AI Response received:', response ? response.substring(0, 100) : 'EMPTY');
      console.log('AI Response length:', response ? response.length : 0);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response || 'Sorry, I could not generate a response. Please try again!',
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => {
        console.log('Adding AI message, total messages:', prev.length + 1);
        return [...prev, aiMessage];
      });

      // Update stats
      const newStats = {
        questions: stats.questions + 1,
        streak: stats.streak + 1,
      };
      setStats(newStats);
      await AsyncStorage.setItem('tutor_stats', JSON.stringify(newStats));
    } catch (error) {
      console.error('sendMessage error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "❌ Sorry, I encountered an error: " + String(error),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const handleQuickAction = (action: string) => {
    sendMessage(action);
  };

  const clearChat = async () => {
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      text: "🔄 Chat cleared! Ready for new questions.\n\nWhat would you like to learn about?",
      isUser: false,
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f0f23" />

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Header */}
        <Header
          isModelReady={isModelReady}
          simpleMode={simpleMode}
          setSimpleMode={setSimpleMode}
          language={language}
          setLanguage={setLanguage}
          stats={stats}
          onClear={clearChat}
        />

        {/* Chat Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.chatContainer}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={true}
          onContentSizeChange={() => {
            scrollViewRef.current?.scrollToEnd({ animated: true });
          }}
        >
          {messages.map((message, index) => (
            <ChatBubble key={`msg-${index}-${message.id}`} message={message} />
          ))}

          {isLoading && (
            <View style={styles.loadingContainer}>
              <View style={styles.loadingBubble}>
                <ActivityIndicator size="small" color="#8b5cf6" />
                <Text style={styles.loadingText}>Thinking...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Quick Actions */}
        <QuickActions onSelect={handleQuickAction} />

        {/* Input Area */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Ask me anything about programming..."
              placeholderTextColor="#666"
              multiline
              maxLength={1000}
              onSubmitEditing={() => sendMessage()}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                (!inputText.trim() || isLoading) && styles.sendButtonDisabled,
              ]}
              onPress={() => sendMessage()}
              disabled={!inputText.trim() || isLoading}
            >
              <Text style={styles.sendButtonText}>
                {isLoading ? '⏳' : '📤'}
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  content: {
    flex: 1,
  },
  chatContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  chatContent: {
    paddingTop: 16,
    paddingBottom: 16,
  },
  loadingContainer: {
    alignItems: 'flex-start',
    marginVertical: 8,
  },
  loadingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  loadingText: {
    color: '#8b5cf6',
    marginLeft: 8,
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(20, 20, 40, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(139, 92, 246, 0.2)',
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#8b5cf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  sendButtonDisabled: {
    backgroundColor: 'rgba(139, 92, 246, 0.3)',
    shadowOpacity: 0,
    elevation: 0,
  },
  sendButtonText: {
    fontSize: 22,
  },
});
