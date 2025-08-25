import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';

type Operator = '+' | '-' | '×' | '÷' | null;

export default function App() {
  const [state, setState] = useState({
    currentValue: '0',
    operator: null as Operator,
    previousValue: '',
  });

  const handleTap = (type: string, value?: string) => {
    if (type === 'number') {
      setState((prev) => ({
        ...prev,
        currentValue: prev.currentValue === '0' ? value! : prev.currentValue + value,
      }));
    }

    if (type === 'operator') {
      setState((prev) => ({
        previousValue: prev.currentValue,
        operator: value as Operator,
        currentValue: '0',
      }));
    }

    if (type === 'equal') {
      let result = 0;
      const prev = parseFloat(state.previousValue);
      const current = parseFloat(state.currentValue);

      switch (state.operator) {
        case '+':
          result = prev + current;
          break;
        case '-':
          result = prev - current;
          break;
        case '×':
          result = prev * current;
          break;
        case '÷':
          result = prev / current;
          break;
      }

      setState({
        currentValue: String(result),
        operator: null,
        previousValue: '',
      });
    }

    if (type === 'clear') {
      setState({
        currentValue: '0',
        operator: null,
        previousValue: '',
      });
    }

    if (type === 'backspace') {
      setState((prev) => ({
        ...prev,
        currentValue:
          prev.currentValue.length > 1
            ? prev.currentValue.slice(0, -1)
            : '0',
      }));
    }

    if (type === 'percentage') {
      setState((prev) => ({
        ...prev,
        currentValue: String(parseFloat(prev.currentValue) / 100),
      }));
    }
  };

  const renderButton = (title: string, onPress: () => void, flex = 1) => (
    <Pressable style={[styles.button, { flex }]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* --- Top Bar (fixed at top) --- */}
      <View style={styles.topBar}>
        {/* Minimize */}
        <Pressable>
          <MaterialIcons name="fullscreen-exit" size={28} color="#fff" />
        </Pressable>

        <View style={styles.topBarRight}>
          {/* Scientific (2x2 layout) */}
          <Pressable style={styles.sciButton}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.sciText}>√</Text>
              <Text style={styles.sciText}>π</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.sciText}>e</Text>
              <Text style={styles.sciText}>=</Text>
            </View>
          </Pressable>

          {/* Grid */}
          <Pressable>
            <MaterialIcons name="grid-view" size={28} color="#fff" />
          </Pressable>

          {/* More */}
          <Pressable>
            <MaterialIcons name="more-vert" size={28} color="#fff" />
          </Pressable>
        </View>
      </View>

      {/* --- Display --- */}
      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>{state.currentValue}</Text>
      </View>

      {/* --- Keypad --- */}
      <View style={styles.keypad}>
        <View style={styles.row}>
          {renderButton('AC', () => handleTap('clear'))}
          {renderButton('⌫', () => handleTap('backspace'))}
          {renderButton('%', () => handleTap('percentage'))}
          {renderButton('÷', () => handleTap('operator', '÷'))}
        </View>

        <View style={styles.row}>
          {renderButton('7', () => handleTap('number', '7'))}
          {renderButton('8', () => handleTap('number', '8'))}
          {renderButton('9', () => handleTap('number', '9'))}
          {renderButton('×', () => handleTap('operator', '×'))}
        </View>

        <View style={styles.row}>
          {renderButton('4', () => handleTap('number', '4'))}
          {renderButton('5', () => handleTap('number', '5'))}
          {renderButton('6', () => handleTap('number', '6'))}
          {renderButton('-', () => handleTap('operator', '-'))}
        </View>

        <View style={styles.row}>
          {renderButton('1', () => handleTap('number', '1'))}
          {renderButton('2', () => handleTap('number', '2'))}
          {renderButton('3', () => handleTap('number', '3'))}
          {renderButton('+', () => handleTap('operator', '+'))}
        </View>

        <View style={styles.row}>
          {renderButton('0', () => handleTap('number', '0'), 2)}
          {renderButton('.', () => handleTap('number', '.'))}
          {renderButton('=', () => handleTap('equal'))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  sciButton: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sciText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 3,
    marginVertical: 2,
  },
  resultContainer: {
    padding: 20,
    alignItems: 'flex-end',
    flex: 1, // pushes keypad down
  },
  resultText: {
    color: '#fff',
    fontSize: 60,
    fontWeight: '200',
  },
  keypad: {
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#333',
    margin: 1,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
  },
});
