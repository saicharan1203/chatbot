import React from 'react';
import { StyleSheet, Text, ScrollView, TouchableOpacity, View } from 'react-native';

interface QuickActionsProps {
    onSelect: (action: string) => void;
}

const QUICK_ACTIONS = [
    { emoji: '🐍', text: 'Explain Python for loop' },
    { emoji: '🌐', text: 'What is HTML?' },
    { emoji: '🎨', text: 'Explain CSS Flexbox' },
    { emoji: '⚡', text: 'JavaScript basics' },
    { emoji: '☕', text: 'Java programming' },
    { emoji: '⚙️', text: 'C programming' },
    { emoji: '🦀', text: 'Rust programming' },
    { emoji: '🗄️', text: 'SQL join query' },
    { emoji: '📊', text: 'Excel formulas' },
    { emoji: '📈', text: 'Power BI tips' },
    { emoji: '🤖', text: 'What is machine learning?' },
    { emoji: '🧠', text: 'Deep learning explained' },
    { emoji: '👁️', text: 'How does CNN work?' },
    { emoji: '📝', text: 'What is NLP?' },
    { emoji: '✨', text: 'Explain generative AI' },
    { emoji: '😂', text: 'Tell me a joke' },
    { emoji: '💪', text: 'I need motivation' },
    { emoji: '✈️', text: 'Travel tips' },
    { emoji: '🏃', text: 'Health tips for programmers' },
    { emoji: '🚀', text: 'How to start learning?' },
];

export const QuickActions: React.FC<QuickActionsProps> = ({ onSelect }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Quick Questions:</Text>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {QUICK_ACTIONS.map((action, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.btn}
                        onPress={() => onSelect(action.text)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.emoji}>{action.emoji}</Text>
                        <Text style={styles.btnText} numberOfLines={1}>{action.text}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 10,
        backgroundColor: 'rgba(20, 20, 40, 0.7)',
        borderTopWidth: 1,
        borderTopColor: 'rgba(139, 92, 246, 0.15)',
    },
    label: {
        color: '#9ca3af',
        fontSize: 12,
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    scrollContent: {
        paddingHorizontal: 12,
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: 'rgba(139, 92, 246, 0.3)',
        marginHorizontal: 4,
    },
    emoji: {
        fontSize: 14,
        marginRight: 6,
    },
    btnText: {
        color: '#c4b5fd',
        fontSize: 13,
        maxWidth: 170,
    },
});
