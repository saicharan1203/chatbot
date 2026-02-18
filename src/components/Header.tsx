/**
 * 📱 Header Component
 * App header with status indicators and controls
 */

import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Modal,
    Switch,
    Animated,
} from 'react-native';

interface HeaderProps {
    isModelReady: boolean;
    simpleMode: boolean;
    setSimpleMode: (value: boolean) => void;
    language: 'both' | 'python' | 'java';
    setLanguage: (value: 'both' | 'python' | 'java') => void;
    stats: { questions: number; streak: number };
    onClear: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    isModelReady,
    simpleMode,
    setSimpleMode,
    language,
    setLanguage,
    stats,
    onClear,
}) => {
    const [showSettings, setShowSettings] = useState(false);
    const [showStats, setShowStats] = useState(false);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                {/* Logo and Title */}
                <View style={styles.titleContainer}>
                    <Text style={styles.logo}>🤖</Text>
                    <View>
                        <Text style={styles.title}>AI Tutor</Text>
                        <View style={styles.statusContainer}>
                            <View style={[styles.statusDot, isModelReady ? styles.statusOnline : styles.statusOffline]} />
                            <Text style={styles.statusText}>
                                {isModelReady ? 'Offline Ready' : 'Loading...'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => setShowStats(true)}
                    >
                        <Text style={styles.actionIcon}>📊</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => setShowSettings(true)}
                    >
                        <Text style={styles.actionIcon}>⚙️</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={onClear}
                    >
                        <Text style={styles.actionIcon}>🗑️</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Settings Modal */}
            <Modal
                visible={showSettings}
                transparent
                animationType="fade"
                onRequestClose={() => setShowSettings(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowSettings(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>⚙️ Settings</Text>

                        {/* Simple Mode Toggle */}
                        <View style={styles.settingRow}>
                            <View>
                                <Text style={styles.settingLabel}>🎓 Simple Mode</Text>
                                <Text style={styles.settingDescription}>
                                    Easier explanations for beginners
                                </Text>
                            </View>
                            <Switch
                                value={simpleMode}
                                onValueChange={setSimpleMode}
                                trackColor={{ false: '#374151', true: '#7c3aed' }}
                                thumbColor={simpleMode ? '#a78bfa' : '#9ca3af'}
                            />
                        </View>

                        {/* Language Filter */}
                        <View style={styles.settingSection}>
                            <Text style={styles.settingLabel}>💻 Language Focus</Text>
                            <View style={styles.languageButtons}>
                                {(['both', 'python', 'java'] as const).map((lang) => (
                                    <TouchableOpacity
                                        key={lang}
                                        style={[
                                            styles.languageButton,
                                            language === lang && styles.languageButtonActive,
                                        ]}
                                        onPress={() => setLanguage(lang)}
                                    >
                                        <Text
                                            style={[
                                                styles.languageButtonText,
                                                language === lang && styles.languageButtonTextActive,
                                            ]}
                                        >
                                            {lang === 'both' ? '🌐 Both' : lang === 'python' ? '🐍 Python' : '☕ Java'}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShowSettings(false)}
                        >
                            <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* Stats Modal */}
            <Modal
                visible={showStats}
                transparent
                animationType="fade"
                onRequestClose={() => setShowStats(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowStats(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>📊 Your Progress</Text>

                        <View style={styles.statsGrid}>
                            <View style={styles.statCard}>
                                <Text style={styles.statNumber}>{stats.questions}</Text>
                                <Text style={styles.statLabel}>Questions Asked</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={styles.statNumber}>🔥 {stats.streak}</Text>
                                <Text style={styles.statLabel}>Learning Streak</Text>
                            </View>
                        </View>

                        <View style={styles.achievementSection}>
                            <Text style={styles.achievementTitle}>🏆 Achievements</Text>
                            <View style={styles.achievements}>
                                {stats.questions >= 1 && (
                                    <Text style={styles.achievement}>🌟 First Question!</Text>
                                )}
                                {stats.questions >= 10 && (
                                    <Text style={styles.achievement}>📚 Curious Learner</Text>
                                )}
                                {stats.questions >= 50 && (
                                    <Text style={styles.achievement}>🎓 Dedicated Student</Text>
                                )}
                                {stats.questions >= 100 && (
                                    <Text style={styles.achievement}>💫 Code Master</Text>
                                )}
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShowStats(false)}
                        >
                            <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(15, 15, 35, 0.95)',
        paddingTop: 50,
        paddingBottom: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(139, 92, 246, 0.3)',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        fontSize: 36,
        marginRight: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    statusOnline: {
        backgroundColor: '#10b981',
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
    },
    statusOffline: {
        backgroundColor: '#f59e0b',
    },
    statusText: {
        color: '#9ca3af',
        fontSize: 12,
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(139, 92, 246, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionIcon: {
        fontSize: 18,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#1e1e3f',
        borderRadius: 20,
        padding: 24,
        width: '85%',
        maxWidth: 400,
        borderWidth: 1,
        borderColor: 'rgba(139, 92, 246, 0.4)',
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 20,
        textAlign: 'center',
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    settingSection: {
        paddingVertical: 12,
    },
    settingLabel: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '600',
    },
    settingDescription: {
        fontSize: 12,
        color: '#9ca3af',
        marginTop: 2,
    },
    languageButtons: {
        flexDirection: 'row',
        marginTop: 12,
        gap: 8,
    },
    languageButton: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    languageButtonActive: {
        backgroundColor: 'rgba(139, 92, 246, 0.3)',
        borderColor: '#8b5cf6',
    },
    languageButtonText: {
        color: '#9ca3af',
        fontSize: 13,
    },
    languageButtonTextActive: {
        color: '#fff',
        fontWeight: '600',
    },
    closeButton: {
        marginTop: 20,
        backgroundColor: '#8b5cf6',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    closeButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(139, 92, 246, 0.3)',
    },
    statNumber: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#c4b5fd',
    },
    statLabel: {
        fontSize: 12,
        color: '#9ca3af',
        marginTop: 4,
        textAlign: 'center',
    },
    achievementSection: {
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: 12,
        padding: 16,
    },
    achievementTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 12,
    },
    achievements: {
        gap: 8,
    },
    achievement: {
        fontSize: 14,
        color: '#c4b5fd',
        paddingVertical: 4,
    },
});
