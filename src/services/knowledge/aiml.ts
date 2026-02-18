export const AI_ML_KNOWLEDGE: Record<string, { keywords: string[]; response: string }> = {
    machine_learning: {
        keywords: ['machine learning', 'ml ', 'supervised', 'unsupervised', 'sklearn', 'scikit'],
        response: `🤖 Machine Learning — Teach Computers to Learn

Machine Learning lets computers learn patterns from data instead of being explicitly programmed.

Types of ML:
1. Supervised Learning — Learn from labeled data
   - Classification: Spam/Not Spam, Cat/Dog
   - Regression: Predict prices, temperatures

2. Unsupervised Learning — Find hidden patterns
   - Clustering: Group similar customers
   - Dimensionality reduction: PCA

3. Reinforcement Learning — Learn by trial and error
   - Game playing, robotics, self-driving

Simple ML Pipeline:
\`\`\`python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# 1. Prepare data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# 2. Train model
model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)

# 3. Predict
predictions = model.predict(X_test)

# 4. Evaluate
accuracy = accuracy_score(y_test, predictions)
print(f"Accuracy: {accuracy:.2%}")
\`\`\`

Common Algorithms:
- Linear Regression — Predict continuous values
- Logistic Regression — Binary classification
- Decision Trees — Rule-based decisions
- Random Forest — Ensemble of trees
- SVM — Find optimal decision boundary
- KNN — Classify by nearest neighbors
- K-Means — Cluster similar data points

Key Steps:
1. Collect and clean data
2. Explore and visualize (EDA)
3. Feature engineering
4. Train/test split
5. Train model
6. Evaluate (accuracy, precision, recall, F1)
7. Tune hyperparameters
8. Deploy`
    },

    deep_learning: {
        keywords: ['deep learning', 'neural network', 'tensorflow', 'pytorch', 'keras', 'backpropagation'],
        response: `🧠 Deep Learning — Neural Networks that Think

Deep Learning uses layered neural networks to learn complex patterns like images, text, and speech.

Simple Neural Network (PyTorch):
\`\`\`python
import torch
import torch.nn as nn

class SimpleNN(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.Sequential(
            nn.Linear(784, 128),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(128, 64),
            nn.ReLU(),
            nn.Linear(64, 10)
        )
    
    def forward(self, x):
        return self.layers(x)
\`\`\`

Keras (simpler API):
\`\`\`python
from tensorflow import keras

model = keras.Sequential([
    keras.layers.Dense(128, activation='relu', input_shape=(784,)),
    keras.layers.Dropout(0.2),
    keras.layers.Dense(64, activation='relu'),
    keras.layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
model.fit(X_train, y_train, epochs=10, batch_size=32)
\`\`\`

Key Concepts:
- Neuron: Takes inputs, applies weights, outputs activation
- Layers: Input -> Hidden layers -> Output
- Activation functions: ReLU, Sigmoid, Softmax
- Loss function: How wrong the model is
- Backpropagation: How the model learns (adjusts weights)
- Epoch: One complete pass through training data
- Batch size: Number of samples per weight update
- Learning rate: How fast the model learns

When to Use Deep Learning:
- Image recognition and classification
- Natural language processing
- Speech recognition
- Game playing (AlphaGo)
- Generative models (GANs, diffusion)`
    },

    cnn_topic: {
        keywords: ['cnn', 'convolutional', 'convolution', 'image classification', 'computer vision', 'yolo', 'resnet'],
        response: `👁️ CNN — Convolutional Neural Networks for Vision

CNNs are designed to process images. They detect edges, shapes, and patterns automatically!

How CNN Works:
1. Convolution Layer — Detect features (edges, corners)
2. ReLU — Add non-linearity
3. Pooling — Reduce size, keep important info
4. Flatten — Convert 2D to 1D
5. Dense Layer — Classification

CNN in Keras:
\`\`\`python
from tensorflow import keras
from tensorflow.keras import layers

model = keras.Sequential([
    layers.Conv2D(32, (3,3), activation='relu', input_shape=(28,28,1)),
    layers.MaxPooling2D((2,2)),
    layers.Conv2D(64, (3,3), activation='relu'),
    layers.MaxPooling2D((2,2)),
    layers.Flatten(),
    layers.Dense(64, activation='relu'),
    layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam', loss='sparse_categorical_crossentropy')
model.fit(train_images, train_labels, epochs=5)
\`\`\`

Popular CNN Architectures:
- LeNet — First successful CNN (digits)
- AlexNet — Won ImageNet 2012
- VGG — Simple, deep architecture
- ResNet — Skip connections (very deep)
- InceptionNet — Multiple filter sizes
- YOLO — Real-time object detection
- EfficientNet — Best accuracy/speed ratio

Applications:
- Image classification (cat vs dog)
- Object detection (YOLO, SSD)
- Face recognition
- Medical imaging (X-ray analysis)
- Self-driving cars
- Image segmentation`
    },

    nlp_topic: {
        keywords: ['nlp', 'natural language', 'text processing', 'tokenization', 'sentiment', 'bert', 'transformer', 'word embedding'],
        response: `📝 NLP — Teaching Computers to Understand Language

Natural Language Processing lets machines read, understand, and generate human text.

Text Preprocessing:
\`\`\`python
import re

text = "Hello! This is NLP. It's AMAZING!! #ai"

# Lowercase
text = text.lower()

# Remove special characters
text = re.sub(r'[^a-zA-Z\\s]', '', text)

# Tokenize (split into words)
tokens = text.split()

# Remove stop words
stop_words = {'is', 'it', 'this', 'the', 'a'}
tokens = [t for t in tokens if t not in stop_words]
\`\`\`

Sentiment Analysis:
\`\`\`python
from transformers import pipeline

sentiment = pipeline("sentiment-analysis")
result = sentiment("I love this product!")
print(result)  # [{'label': 'POSITIVE', 'score': 0.99}]
\`\`\`

Key NLP Concepts:
- Tokenization — Split text into words/subwords
- Word Embeddings — Words as vectors (Word2Vec, GloVe)
- TF-IDF — Measure word importance
- RNN/LSTM — Process sequences
- Attention — Focus on relevant parts of input
- Transformers — Modern architecture (BERT, GPT)

Popular Models:
- BERT — Bidirectional understanding (Google)
- GPT — Text generation (OpenAI)
- T5 — Text-to-text framework (Google)
- RoBERTa — Improved BERT (Meta)

Applications:
- Chatbots and virtual assistants
- Machine translation
- Sentiment analysis
- Text summarization
- Question answering
- Named entity recognition`
    },

    gen_ai: {
        keywords: ['generative ai', 'gen ai', 'gpt', 'llm', 'large language model', 'prompt engineering', 'chatgpt', 'gemini', 'claude', 'diffusion'],
        response: `✨ Generative AI — AI That Creates New Content

Generative AI creates text, images, code, music, and video from prompts!

Types of Generative AI:
1. Text Generation (LLMs): GPT-4, Gemini, Claude, LLaMA
2. Image Generation: DALL-E, Midjourney, Stable Diffusion
3. Code Generation: GitHub Copilot, CodeLlama
4. Audio/Music: Suno, MusicLM
5. Video: Sora, Runway

How LLMs Work:
- Trained on massive text datasets
- Learn patterns, grammar, facts, reasoning
- Predict the next most likely token
- Transformer architecture with attention mechanism
- Billions of parameters

Prompt Engineering Tips:
- Be specific and clear
- Provide context and examples
- Use "Act as a [role]" for persona
- Break complex tasks into steps
- Specify output format (JSON, table, bullet points)
- Use few-shot examples for better results

Using OpenAI API:
\`\`\`python
from openai import OpenAI

client = OpenAI(api_key="your-key")
response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a helpful tutor"},
        {"role": "user", "content": "Explain recursion simply"}
    ]
)
print(response.choices[0].message.content)
\`\`\`

Key Concepts:
- Temperature: 0 = deterministic, 1 = creative
- Tokens: Units of text (roughly 4 chars per token)
- Context window: How much text the model can process
- Fine-tuning: Customize model for specific tasks
- RAG: Retrieval-Augmented Generation (add your own data)
- Hallucination: When AI generates false information`
    },

    ai_general: {
        keywords: ['artificial intelligence', ' ai ', 'what is ai'],
        response: `🤖 Artificial Intelligence — Making Machines Smart

AI is the field of making computers perform tasks that typically require human intelligence.

Branches of AI:
1. Machine Learning — Learn from data
2. Deep Learning — Neural networks
3. Computer Vision — Understand images/video
4. NLP — Understand language
5. Robotics — Physical AI agents
6. Expert Systems — Rule-based decisions

AI Timeline:
- 1950: Turing Test proposed
- 1997: Deep Blue beats chess champion
- 2012: AlexNet wins ImageNet (deep learning boom)
- 2016: AlphaGo beats Go champion
- 2022: ChatGPT launches (LLM revolution)
- 2024+: Multimodal AI, AI agents

Types of AI:
- Narrow AI (ANI) — Does one task well (what we have now)
- General AI (AGI) — Human-level intelligence (future goal)
- Super AI (ASI) — Surpasses humans (theoretical)

Popular AI Tools:
- ChatGPT / GPT-4 — Text generation
- Midjourney / DALL-E — Image generation
- GitHub Copilot — Code assistance
- TensorFlow / PyTorch — ML frameworks
- Hugging Face — Model hub and tools

Career Paths in AI:
- ML Engineer — Build and deploy models
- Data Scientist — Analyze data, build models
- AI Researcher — Push boundaries of AI
- MLOps Engineer — Deploy AI at scale
- Prompt Engineer — Optimize AI interactions`
    },
};
