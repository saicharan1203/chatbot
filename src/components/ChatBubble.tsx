/**
 * Chat Bubble Component - Ultra Simple
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ChatBubbleProps {
    message: {
        id: string;
        text: string;
        isUser: boolean;
        timestamp: Date;
    };
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
    const isUser = message.isUser;
    const text = message.text || '';

    return (
        <View style={[styles.wrap, isUser ? styles.wrapUser : styles.wrapAI]}>
            <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAI]}>
                <Text style={[styles.txt, isUser ? styles.txtUser : styles.txtAI]}>
                    {text}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrap: {
        marginVertical: 4,
        maxWidth: '85%',
    },
    wrapUser: {
        alignSelf: 'flex-end',
    },
    wrapAI: {
        alignSelf: 'flex-start',
    },
    bubble: {
        borderRadius: 16,
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    bubbleUser: {
        backgroundColor: '#8b5cf6',
    },
    bubbleAI: {
        backgroundColor: '#1e1e3e',
        borderWidth: 1,
        borderColor: '#333366',
    },
    txt: {
        fontSize: 15,
        lineHeight: 22,
    },
    txtUser: {
        color: '#ffffff',
    },
    txtAI: {
        color: '#e0e0e0',
    },
});
